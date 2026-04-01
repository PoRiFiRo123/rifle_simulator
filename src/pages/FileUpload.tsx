import { useState, useRef, useCallback } from 'react';
import { Upload, Target, Award, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { detectRedLaser, drawCrosshair, LaserDetectionResult } from '@/lib/laserDetection';
import { toast } from 'sonner';

const FileUpload = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [analysisResult, setAnalysisResult] = useState<LaserDetectionResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = useCallback((file: File) => {
        if (!file.type.startsWith('image/')) {
            toast.error('Please select a valid image file');
            return;
        }

        setSelectedFile(file);
        setAnalysisResult(null);

        // Create preview URL
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);

        // Auto-analyze after file selection
        analyzeImage(file);
    }, []);

    const analyzeImage = useCallback(async (file: File) => {
        setIsAnalyzing(true);

        try {
            // Try backend API first
            const formData = new FormData();
            formData.append('file', file);

            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

            try {
                const response = await fetch(`${API_URL}/api/upload`, {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    const data = await response.json();

                    if (data.success && data.data) {
                        const result = data.data;

                        const analysisResult: LaserDetectionResult = {
                            detected: result.detected,
                            position: result.position ? { x: result.position.x, y: result.position.y } : undefined,
                            score: result.score,
                            maxRedIntensity: result.max_red_intensity,
                        };

                        setAnalysisResult(analysisResult);

                        const img = new Image();
                        const url = result.image_url || URL.createObjectURL(file);

                        img.onload = () => {
                            const canvas = canvasRef.current;
                            if (!canvas) return;

                            const ctx = canvas.getContext('2d');
                            if (!ctx) return;

                            canvas.width = img.width;
                            canvas.height = img.height;
                            ctx.drawImage(img, 0, 0);

                            if (result.detected && result.position) {
                                drawCrosshair(ctx, result.position);
                                toast.success(`Laser detected! Score: ${result.score}`);
                            } else {
                                toast.warning('No laser detected on the target');
                            }

                            if (!result.image_url) {
                                URL.revokeObjectURL(url);
                            }
                        };

                        img.onerror = () => {
                            toast.error('Failed to load image from backend URL');
                            if (!result.image_url) {
                                URL.revokeObjectURL(url);
                            }
                        };

                        img.src = url;
                        setIsAnalyzing(false);
                        return; // Exit if backend analysis was successful
                    } else {
                        console.log('Backend analysis failed or returned no data, trying client-side.');
                        toast.warning(data.message || 'Backend analysis failed, trying client-side.');
                    }
                } else {
                    console.log(`Backend response not OK (${response.status}), trying client-side.`);
                    toast.warning(`Backend responded with status ${response.status}, trying client-side analysis.`);
                }
            } catch (backendError) {
                // This catch block handles network errors or issues with the fetch itself
                console.log('Backend not available or failed, using client-side analysis:', backendError);
                toast.info('Backend not available, falling back to client-side analysis.');
            }

            // Fallback to client-side analysis
            toast.info('Using client-side analysis');

            const img = new Image();
            const url = URL.createObjectURL(file);

            img.onload = () => {
                const canvas = canvasRef.current;
                if (!canvas) return;

                const ctx = canvas.getContext('2d');
                if (!ctx) return;

                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);

                const imageData = ctx.getImageData(0, 0, img.width, img.height);
                const result = detectRedLaser(imageData);
                setAnalysisResult(result);

                if (result.detected && result.position) {
                    drawCrosshair(ctx, result.position);
                    toast.success(`Laser detected! Score: ${result.score}`);
                } else {
                    toast.warning('No laser detected on the target');
                }

                setIsAnalyzing(false);
                URL.revokeObjectURL(url);
            };

            img.onerror = () => {
                toast.error('Failed to load image for client-side analysis');
                setIsAnalyzing(false);
                URL.revokeObjectURL(url);
            };

            img.src = url;

        } catch (error) {
            console.error('Analysis error:', error);
            toast.error(`Failed to analyze image: ${error instanceof Error ? error.message : 'Unknown error'}`);
            setIsAnalyzing(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            handleFileSelect(file);
        }
    }, [handleFileSelect]);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    }, []);

    const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFileSelect(file);
        }
    }, [handleFileSelect]);

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                        <Target className="w-10 h-10 text-red-500" />
                        Strike Point Analyzer
                    </h1>
                    <p className="text-slate-300">Upload target images to analyze laser hit positions and calculate scores</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Upload Section */}
                    <Card className="bg-slate-800/50 border-slate-700">
                        <CardHeader>
                            <CardTitle className="text-white">Upload Target Image</CardTitle>
                            <CardDescription>Drag and drop or click to select an image with a red laser dot</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onClick={triggerFileInput}
                                className="border-2 border-dashed border-slate-600 rounded-lg p-12 text-center cursor-pointer hover:border-red-500 transition-colors bg-slate-900/50"
                            >
                                <Upload className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                                <p className="text-slate-300 mb-2">Drop your target image here</p>
                                <p className="text-sm text-slate-500">or click to browse</p>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileInputChange}
                                    className="hidden"
                                />
                            </div>

                            {selectedFile && (
                                <div className="mt-4 p-4 bg-slate-900/50 rounded-lg">
                                    <p className="text-sm text-slate-300">
                                        <span className="font-semibold">Selected:</span> {selectedFile.name}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">
                                        {(selectedFile.size / 1024).toFixed(2)} KB
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Results Section */}
                    <Card className="bg-slate-800/50 border-slate-700">
                        <CardHeader>
                            <CardTitle className="text-white">Analysis Results</CardTitle>
                            <CardDescription>Laser detection and scoring information</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isAnalyzing ? (
                                <div className="text-center py-12">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
                                    <p className="text-slate-300">Analyzing image...</p>
                                </div>
                            ) : analysisResult ? (
                                <div className="space-y-4">
                                    {analysisResult.detected ? (
                                        <>
                                            <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                                                <Target className="w-8 h-8 text-green-500" />
                                                <div>
                                                    <p className="font-semibold text-green-400">Laser Detected!</p>
                                                    <p className="text-sm text-slate-300">Red laser point found on target</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="p-4 bg-slate-900/50 rounded-lg">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Award className="w-5 h-5 text-yellow-500" />
                                                        <p className="text-sm text-slate-400">Score</p>
                                                    </div>
                                                    <p className="text-3xl font-bold text-white">{analysisResult.score}</p>
                                                    <p className="text-xs text-slate-500 mt-1">out of 10</p>
                                                </div>

                                                <div className="p-4 bg-slate-900/50 rounded-lg">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <MapPin className="w-5 h-5 text-red-500" />
                                                        <p className="text-sm text-slate-400">Position</p>
                                                    </div>
                                                    <p className="text-lg font-semibold text-white">
                                                        ({analysisResult.position?.x}, {analysisResult.position?.y})
                                                    </p>
                                                    <p className="text-xs text-slate-500 mt-1">pixel coordinates</p>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-slate-900/50 rounded-lg">
                                                <p className="text-sm text-slate-400 mb-1">Red Intensity</p>
                                                <div className="w-full bg-slate-700 rounded-full h-2">
                                                    <div
                                                        className="bg-red-500 h-2 rounded-full transition-all"
                                                        style={{ width: `${(analysisResult.maxRedIntensity || 0) / 255 * 100}%` }}
                                                    ></div>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-1">{analysisResult.maxRedIntensity} / 255</p>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex items-center gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                                            <Target className="w-8 h-8 text-yellow-500" />
                                            <div>
                                                <p className="font-semibold text-yellow-400">No Laser Detected</p>
                                                <p className="text-sm text-slate-300">No red laser point found on this target</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-12 text-slate-400">
                                    <Target className="w-16 h-16 mx-auto mb-4 opacity-30" />
                                    <p>Upload an image to see analysis results</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Image Preview with Overlay */}
                {previewUrl && (
                    <Card className="mt-6 bg-slate-800/50 border-slate-700">
                        <CardHeader>
                            <CardTitle className="text-white">Target Image with Hit Marker</CardTitle>
                            <CardDescription>Green crosshair indicates detected laser position</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="relative bg-slate-900 rounded-lg p-4 flex justify-center">
                                <canvas
                                    ref={canvasRef}
                                    className="max-w-full h-auto rounded-lg shadow-2xl"
                                />
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default FileUpload;
