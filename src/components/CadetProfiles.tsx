import { Link } from "react-router-dom";
import { Award, TrendingUp, Target, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const cadets = [
  {
    name: "Lt. Arjun Singh",
    rank: "Lieutenant",
    avatar: "AS",
    score: 94.2,
    sessions: 156,
    trend: "+5.2%",
    badge: "Expert",
    specialty: "Long Range",
  },
  {
    name: "Cdt. Priya Sharma",
    rank: "Cadet",
    avatar: "PS",
    score: 87.5,
    sessions: 89,
    trend: "+12.1%",
    badge: "Marksman",
    specialty: "Speed Shooting",
  },
  {
    name: "Sgt. Vikram Rao",
    rank: "Sergeant",
    avatar: "VR",
    score: 91.8,
    sessions: 234,
    trend: "+2.3%",
    badge: "Expert",
    specialty: "Tactical",
  },
  {
    name: "Cdt. Aisha Khan",
    rank: "Cadet",
    avatar: "AK",
    score: 82.3,
    sessions: 45,
    trend: "+18.7%",
    badge: "Trainee",
    specialty: "Precision",
  },
];

const CadetProfiles = () => {
  return (
    <section id="cadets" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-mono text-sm text-primary mb-4 tracking-widest">// PERSONNEL</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Cadet <span className="text-gradient">Profiles</span>
          </h2>
          <p className="text-muted-foreground">
            Track individual progress and performance across all training modules
          </p>
        </div>

        {/* Cadet Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {cadets.map((cadet, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              {/* Header */}
              <div className="bg-secondary p-4 relative">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center font-display font-bold text-primary">
                    {cadet.avatar}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">{cadet.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{cadet.rank}</p>
                  </div>
                </div>
                
                {/* Badge */}
                <div className={`absolute top-3 right-3 px-2 py-1 rounded text-xs font-mono ${
                  cadet.badge === 'Expert' ? 'bg-primary/20 text-primary' :
                  cadet.badge === 'Marksman' ? 'bg-accent/20 text-accent' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {cadet.badge}
                </div>
              </div>

              {/* Stats */}
              <div className="p-4 space-y-4">
                {/* Score */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs">
                    <Target className="w-4 h-4" />
                    Accuracy
                  </div>
                  <span className="font-display font-bold text-foreground">{cadet.score}%</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
                    style={{ width: `${cadet.score}%` }}
                  />
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Shield className="w-3 h-3" />
                    {cadet.sessions} sessions
                  </div>
                  <div className="flex items-center gap-1 text-success">
                    <TrendingUp className="w-3 h-3" />
                    {cadet.trend}
                  </div>
                </div>

                {/* Specialty */}
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">Specialty</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="font-mono text-sm text-foreground">{cadet.specialty}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/cadets">
            <Button variant="outline" size="lg">
              View All Cadets
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CadetProfiles;
