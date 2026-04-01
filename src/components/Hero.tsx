import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Crosshair, Activity, Zap, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 tactical-grid opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      
      {/* Animated Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="w-[600px] h-[600px] rounded-full border border-primary/10 absolute -translate-x-1/2 -translate-y-1/2" />
          <div className="w-[500px] h-[500px] rounded-full border border-primary/20 absolute -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          <div className="w-[400px] h-[400px] rounded-full border border-accent/20 absolute -translate-x-1/2 -translate-y-1/2" />
          <div className="w-[300px] h-[300px] rounded-full border border-primary/30 absolute -translate-x-1/2 -translate-y-1/2 animate-[spin_20s_linear_infinite]" />
          
          {/* Crosshair Center */}
          <div className="absolute -translate-x-1/2 -translate-y-1/2">
            <Crosshair className="w-16 h-16 text-primary/50" />
          </div>
        </div>
      </div>

      {/* Corner HUD Elements */}
      <div className="absolute top-24 left-8 font-mono text-xs text-muted-foreground hidden lg:block">
        <div className="border-l-2 border-t-2 border-primary/30 pl-3 pt-2">
          <p className="text-primary">SYS_STATUS: <span className="text-success">ONLINE</span></p>
          <p>LAT: 28.5383° N</p>
          <p>LON: 77.3489° E</p>
        </div>
      </div>

      <div className="absolute top-24 right-8 font-mono text-xs text-muted-foreground hidden lg:block text-right">
        <div className="border-r-2 border-t-2 border-accent/30 pr-3 pt-2">
          <p className="text-accent">SENSORS: <span className="text-success">ACTIVE</span></p>
          <p>TARGETS: 12</p>
          <p>ACCURACY: 94.7%</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-in">
            <Activity className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm text-primary">Next-Gen Training Technology</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">IoT-Powered</span>
            <br />
            <span className="text-gradient">Rifle Firing Simulator</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Advanced real-time shot visualization, AI-driven analytics, and comprehensive 
            cadet performance tracking for next-generation military training.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/dashboard">
              <Button variant="tactical" size="xl">
                <Zap className="w-5 h-5" />
                Start Training
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/request-demo">
              <Button variant="outline" size="xl">
                Watch Demo
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {[
              { value: "10K+", label: "Cadets Trained" },
              { value: "99.2%", label: "Accuracy Rate" },
              { value: "50ms", label: "Response Time" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-mono">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
