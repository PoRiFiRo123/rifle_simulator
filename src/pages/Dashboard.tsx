import { Activity, TrendingUp, Target, Clock, Crosshair } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  const shotData = [
    { x: 45, y: 35, score: 10 },
    { x: 52, y: 48, score: 9 },
    { x: 48, y: 52, score: 9 },
    { x: 55, y: 45, score: 8 },
    { x: 42, y: 55, score: 8 },
    { x: 50, y: 42, score: 10 },
    { x: 58, y: 50, score: 7 },
    { x: 47, y: 58, score: 8 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4">
            {/* Page Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="font-mono text-sm text-accent mb-4 tracking-widest">// LIVE INTERFACE</p>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Training <span className="text-gradient">Dashboard</span>
              </h1>
              <p className="text-muted-foreground">
                Real-time visualization and analytics at your fingertips
              </p>
            </div>

            {/* Dashboard Preview */}
            <div className="max-w-6xl mx-auto">
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-2xl shadow-primary/5">
                {/* Dashboard Header */}
                <div className="bg-secondary px-6 py-4 flex items-center justify-between border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-danger" />
                      <div className="w-3 h-3 rounded-full bg-warning" />
                      <div className="w-3 h-3 rounded-full bg-success" />
                    </div>
                    <span className="font-mono text-sm text-muted-foreground">training_session_047.tsx</span>
                  </div>
                  <div className="flex items-center gap-2 text-success font-mono text-sm">
                    <Activity className="w-4 h-4" />
                    LIVE
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 grid lg:grid-cols-3 gap-6">
                  {/* Target Visualization */}
                  <div className="lg:col-span-2 bg-background rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display text-sm font-semibold text-foreground">Shot Visualization</h3>
                      <span className="font-mono text-xs text-primary">8 SHOTS</span>
                    </div>
                    
                    {/* Target */}
                    <div className="relative aspect-square max-w-md mx-auto">
                      {/* Target Rings */}
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        {[45, 35, 25, 15, 8].map((r, i) => (
                          <circle
                            key={i}
                            cx="50"
                            cy="50"
                            r={r}
                            fill="none"
                            stroke={i === 4 ? "hsl(var(--primary))" : "hsl(var(--border))"}
                            strokeWidth={i === 4 ? "2" : "0.5"}
                            className={i === 4 ? "animate-pulse" : ""}
                          />
                        ))}
                        {/* Crosshair */}
                        <line x1="50" y1="5" x2="50" y2="95" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.5" />
                        <line x1="5" y1="50" x2="95" y2="50" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.5" />
                        
                        {/* Shot Points */}
                        {shotData.map((shot, index) => (
                          <g key={index}>
                            <circle
                              cx={shot.x}
                              cy={shot.y}
                              r="2"
                              fill={shot.score >= 9 ? "hsl(var(--success))" : shot.score >= 8 ? "hsl(var(--warning))" : "hsl(var(--danger))"}
                              className="animate-pulse"
                            />
                            <circle
                              cx={shot.x}
                              cy={shot.y}
                              r="4"
                              fill="none"
                              stroke={shot.score >= 9 ? "hsl(var(--success))" : shot.score >= 8 ? "hsl(var(--warning))" : "hsl(var(--danger))"}
                              strokeWidth="0.5"
                              opacity="0.5"
                            />
                          </g>
                        ))}
                      </svg>
                      
                      {/* Score Labels */}
                      <div className="absolute top-2 left-2 font-mono text-xs text-muted-foreground">10</div>
                      <div className="absolute top-2 right-2 font-mono text-xs text-muted-foreground">9</div>
                    </div>
                  </div>

                  {/* Stats Panel */}
                  <div className="space-y-4">
                    {/* Score Card */}
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                          <Target className="w-4 h-4" />
                          SESSION SCORE
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-4xl font-display font-bold text-primary">69<span className="text-2xl">/80</span></p>
                        <p className="text-xs text-success font-mono mt-1">+12% vs avg</p>
                      </CardContent>
                    </Card>

                    {/* Accuracy Card */}
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                          <Crosshair className="w-4 h-4" />
                          ACCURACY
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-4xl font-display font-bold text-accent">86.3<span className="text-2xl">%</span></p>
                        <div className="w-full h-2 bg-secondary rounded-full mt-2">
                          <div className="h-full bg-accent rounded-full" style={{ width: "86.3%" }} />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Trend Card */}
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                          <TrendingUp className="w-4 h-4" />
                          TREND
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-end gap-1 h-12">
                          {[40, 55, 45, 60, 75, 70, 85, 80].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-primary/20 rounded-t"
                              style={{ height: `${h}%` }}
                            >
                              <div 
                                className="w-full bg-primary rounded-t transition-all"
                                style={{ height: `${Math.min(100, h + 20)}%` }}
                              />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Time Card */}
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                          <Clock className="w-4 h-4" />
                          SESSION TIME
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-mono font-bold text-foreground">12:34</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="outline">Export Report</Button>
              <Button variant="default">Start New Session</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;





