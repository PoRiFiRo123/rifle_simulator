import { Award, TrendingUp, Target, Shield, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
  {
    name: "Cpt. Rajesh Kumar",
    rank: "Captain",
    avatar: "RK",
    score: 96.5,
    sessions: 312,
    trend: "+1.8%",
    badge: "Expert",
    specialty: "Long Range",
  },
  {
    name: "Cdt. Meera Patel",
    rank: "Cadet",
    avatar: "MP",
    score: 79.8,
    sessions: 34,
    trend: "+25.3%",
    badge: "Trainee",
    specialty: "Precision",
  },
  {
    name: "Sgt. Anil Desai",
    rank: "Sergeant",
    avatar: "AD",
    score: 89.4,
    sessions: 178,
    trend: "+3.7%",
    badge: "Marksman",
    specialty: "Tactical",
  },
  {
    name: "Cdt. Kavya Reddy",
    rank: "Cadet",
    avatar: "KR",
    score: 85.1,
    sessions: 67,
    trend: "+15.2%",
    badge: "Marksman",
    specialty: "Speed Shooting",
  },
];

const Cadets = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Page Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="font-mono text-sm text-primary mb-4 tracking-widest">// PERSONNEL</p>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Cadet <span className="text-gradient">Profiles</span>
              </h1>
              <p className="text-muted-foreground">
                Track individual progress and performance across all training modules
              </p>
            </div>

            {/* Search and Filter */}
            <div className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search cadets..."
                  className="pl-10 font-mono"
                />
              </div>
              <Button variant="outline" className="font-mono">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            {/* Cadet Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {cadets.map((cadet, index) => (
                <Card
                  key={index}
                  className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                >
                  {/* Header */}
                  <CardHeader className="bg-secondary relative">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center font-display font-bold text-primary">
                        {cadet.avatar}
                      </div>
                      <div>
                        <CardTitle className="font-display text-base">{cadet.name}</CardTitle>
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
                  </CardHeader>

                  {/* Stats */}
                  <CardContent className="p-4 space-y-4">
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
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="default" size="sm">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Cadets;





