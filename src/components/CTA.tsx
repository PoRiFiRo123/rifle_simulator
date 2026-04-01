import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Zap } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute inset-0 tactical-grid opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
            <FileText className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm text-primary">Exportable Reports</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Ready to Transform Your
            <br />
            <span className="text-gradient">Training Program?</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join defense academies worldwide using our IoT-powered rifle simulator 
            for enhanced training outcomes and comprehensive performance analytics.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/request-demo">
              <Button variant="tactical" size="xl">
                <Zap className="w-5 h-5" />
                Schedule Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" size="xl">
              Download Brochure
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 border-t border-border">
            <p className="font-mono text-xs text-muted-foreground mb-6">TRUSTED BY DEFENSE ORGANIZATIONS</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
              {["INDIAN ARMY", "NDA KHADAKWASLA", "IMA DEHRADUN", "OTA CHENNAI", "AFMC PUNE"].map((org, index) => (
                <span key={index} className="font-display text-sm tracking-widest text-muted-foreground">
                  {org}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
