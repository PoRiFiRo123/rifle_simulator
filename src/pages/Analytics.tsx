import { Brain, TrendingUp, AlertCircle, CheckCircle2, BarChart3, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const insights = [
  {
    type: "improvement",
    icon: TrendingUp,
    title: "Consistency Improving",
    description: "Shot grouping has tightened by 23% over the last 5 sessions",
    color: "success",
  },
  {
    type: "alert",
    icon: AlertCircle,
    title: "Stance Correction Needed",
    description: "Left shoulder dropping detected during sustained fire sequences",
    color: "warning",
  },
  {
    type: "success",
    icon: CheckCircle2,
    title: "Breath Control Mastered",
    description: "Respiratory patterns now optimal for precision shooting",
    color: "success",
  },
  {
    type: "improvement",
    icon: TrendingUp,
    title: "Trigger Control Enhanced",
    description: "Squeeze consistency improved by 18% in recent sessions",
    color: "success",
  },
];

const Analytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 tactical-grid opacity-20" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Page Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="font-mono text-sm text-accent mb-4 tracking-widest">// AI ANALYTICS</p>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Performance <span className="text-gradient">Analytics</span>
              </h1>
              <p className="text-muted-foreground">
                AI-driven insights and comprehensive performance metrics
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto mb-12">
              {/* Content */}
              <div>
                <h2 className="text-2xl font-display font-bold mb-6">
                  AI-Driven <span className="text-gradient">Insights</span>
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Our machine learning algorithms analyze thousands of data points to provide 
                  actionable insights and personalized training recommendations.
                </p>

                {/* Insights List */}
                <div className="space-y-4">
                  {insights.map((insight, index) => (
                    <Card
                      key={index}
                      className="hover:border-primary/30 transition-colors"
                    >
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            insight.color === 'success' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                          }`}>
                            <insight.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-display font-semibold text-foreground mb-1">{insight.title}</h4>
                            <p className="text-sm text-muted-foreground">{insight.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* AI Visualization */}
              <div className="relative">
                <Card className="relative overflow-hidden">
                  {/* Scan Effect */}
                  <div className="absolute inset-0 scan-line opacity-50" />
                  
                  {/* Header */}
                  <CardHeader>
                    <div className="flex items-center gap-3 relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <Brain className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="font-display">Neural Analysis</CardTitle>
                        <p className="font-mono text-xs text-muted-foreground">Processing training data...</p>
                      </div>
                    </div>
                  </CardHeader>

                  {/* Metrics Grid */}
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 relative z-10 mb-6">
                      {[
                        { label: "Patterns Analyzed", value: "12,847" },
                        { label: "Prediction Accuracy", value: "94.7%" },
                        { label: "Training Hours", value: "1,240" },
                        { label: "Improvements Found", value: "23" },
                      ].map((metric, index) => (
                        <div key={index} className="bg-background rounded-lg p-4 border border-border">
                          <p className="font-mono text-xs text-muted-foreground mb-1">{metric.label}</p>
                          <p className="font-display text-2xl font-bold text-foreground">{metric.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Network Visualization */}
                    <div className="relative z-10">
                      <p className="font-mono text-xs text-muted-foreground mb-3">Neural Network Activity</p>
                      <div className="flex items-center gap-2">
                        {Array.from({ length: 20 }).map((_, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-primary rounded-full animate-pulse"
                            style={{
                              height: `${Math.random() * 40 + 10}px`,
                              animationDelay: `${i * 0.1}s`,
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Corner Decorations */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/50" />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-display font-bold mb-6 text-center">
                Performance <span className="text-gradient">Metrics</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BarChart3 className="w-5 h-5" />
                      <CardTitle className="text-lg">Overall Accuracy</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-display font-bold text-primary mb-2">87.3%</p>
                    <p className="text-sm text-success font-mono">+5.2% vs last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Activity className="w-5 h-5" />
                      <CardTitle className="text-lg">Active Sessions</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-display font-bold text-accent mb-2">1,247</p>
                    <p className="text-sm text-success font-mono">+12% vs last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <TrendingUp className="w-5 h-5" />
                      <CardTitle className="text-lg">Improvement Rate</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-display font-bold text-primary mb-2">18.7%</p>
                    <p className="text-sm text-success font-mono">Average cadet improvement</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Export Button */}
            <div className="flex justify-center mt-12">
              <Button variant="outline" size="lg">
                Export Analytics Report
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Analytics;





