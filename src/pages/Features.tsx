import { 
  Target, 
  Activity, 
  Users, 
  BarChart3, 
  Brain, 
  FileText,
  Volume2,
  Radar
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "Real-Time Shot Visualization",
    description: "Live target overlay with instant shot placement feedback, precision scoring, and trajectory analysis.",
    color: "primary",
  },
  {
    icon: Volume2,
    title: "Audio-Visual Feedback",
    description: "Immersive recoil simulation, gunshot audio, and visual hit markers for realistic training experience.",
    color: "accent",
  },
  {
    icon: Users,
    title: "Cadet Profiles",
    description: "Comprehensive trainee management with progress tracking, skill assessments, and training history.",
    color: "primary",
  },
  {
    icon: Activity,
    title: "Posture & Stability",
    description: "IoT sensor-based posture monitoring with real-time stance correction and stability metrics.",
    color: "accent",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "In-depth analytics dashboard with shot grouping analysis, improvement trends, and benchmarking.",
    color: "primary",
  },
  {
    icon: Brain,
    title: "AI-Driven Insights",
    description: "Machine learning algorithms provide personalized training recommendations and weakness identification.",
    color: "accent",
  },
  {
    icon: FileText,
    title: "Exportable Reports",
    description: "Generate detailed PDF reports for training sessions, progress reviews, and certification purposes.",
    color: "primary",
  },
  {
    icon: Radar,
    title: "Sensor Integration",
    description: "Seamless connectivity with IoT sensors, wearables, and training equipment for data synchronization.",
    color: "accent",
  },
];

const Features = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <section className="py-24 relative">
          <div className="absolute inset-0 tactical-grid opacity-30" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Page Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="font-mono text-sm text-primary mb-4 tracking-widest">// CAPABILITIES</p>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Advanced Training <span className="text-gradient">Features</span>
              </h1>
              <p className="text-muted-foreground">
                State-of-the-art technology powering the next generation of marksmanship training
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="group relative hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                >
                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <CardHeader>
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      feature.color === 'primary' 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-accent/10 text-accent'
                    }`}>
                      <feature.icon className="w-6 h-6" />
                    </div>

                    {/* Content */}
                    <CardTitle className="font-display text-lg mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Index Number */}
                    <span className="absolute top-4 right-4 font-mono text-xs text-muted-foreground/30">
                      0{index + 1}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Info Section */}
            <div className="mt-24 max-w-4xl mx-auto">
              <div className="bg-card border border-border rounded-xl p-8">
                <h2 className="text-2xl font-display font-bold mb-4 text-center">
                  Integrated Training <span className="text-gradient">Ecosystem</span>
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  Our platform seamlessly integrates hardware sensors, software analytics, and AI-powered insights 
                  to create a comprehensive training solution that adapts to each cadet's unique learning curve.
                </p>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <p className="text-3xl font-display font-bold text-primary mb-2">50ms</p>
                    <p className="text-sm text-muted-foreground font-mono">Response Time</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-bold text-accent mb-2">99.2%</p>
                    <p className="text-sm text-muted-foreground font-mono">Uptime</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-bold text-primary mb-2">10K+</p>
                    <p className="text-sm text-muted-foreground font-mono">Active Users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Features;





