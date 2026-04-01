import { Brain, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";

const Analytics = () => {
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
  ];

  return (
    <section id="analytics" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tactical-grid opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div>
            <p className="font-mono text-sm text-accent mb-4 tracking-widest">// AI ANALYTICS</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              AI-Driven <span className="text-gradient">Insights</span>
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Our machine learning algorithms analyze thousands of data points to provide 
              actionable insights and personalized training recommendations.
            </p>

            {/* Insights List */}
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors"
                >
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
              ))}
            </div>
          </div>

          {/* AI Visualization */}
          <div className="relative">
            <div className="bg-card border border-border rounded-xl p-8 relative overflow-hidden">
              {/* Scan Effect */}
              <div className="absolute inset-0 scan-line opacity-50" />
              
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground">Neural Analysis</p>
                  <p className="font-mono text-xs text-muted-foreground">Processing training data...</p>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 relative z-10">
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
              <div className="mt-6 relative z-10">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
