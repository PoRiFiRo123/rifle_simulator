import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import CadetProfiles from "@/components/CadetProfiles";
import Analytics from "@/components/Analytics";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Dashboard />
        <CadetProfiles />
        <Analytics />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
