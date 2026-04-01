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
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 tactical-grid opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-mono text-sm text-primary mb-4 tracking-widest">// CAPABILITIES</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Advanced Training <span className="text-gradient">Features</span>
          </h2>
          <p className="text-muted-foreground">
            State-of-the-art technology powering the next generation of marksmanship training
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Icon */}
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                feature.color === 'primary' 
                  ? 'bg-primary/10 text-primary' 
                  : 'bg-accent/10 text-accent'
              }`}>
                <feature.icon className="w-6 h-6" />
              </div>

              {/* Content */}
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Index Number */}
              <span className="absolute top-4 right-4 font-mono text-xs text-muted-foreground/30">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
