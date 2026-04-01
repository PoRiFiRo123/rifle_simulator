import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Mail, Phone, Building, User, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const RequestDemo = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    role: "",
    preferredDate: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Demo request:", formData);
    alert("Demo request submitted! We'll contact you soon.");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="flex items-center justify-center min-h-[calc(100vh-4rem)] py-12 px-4">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative">
                <Target className="w-10 h-10 text-primary" />
                <div className="absolute inset-0 w-10 h-10 bg-primary/20 rounded-full animate-ping" />
              </div>
              <span className="font-display text-2xl font-bold tracking-wider text-foreground">
                RIFLE<span className="text-primary">SIM</span>
              </span>
            </div>
            <p className="font-mono text-sm text-primary mb-2 tracking-widest">// REQUEST DEMO</p>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Schedule a <span className="text-gradient">Demo</span>
            </h1>
            <p className="text-muted-foreground">
              Experience our advanced training platform firsthand
            </p>
          </div>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-display">Demo Request Form</CardTitle>
              <CardDescription>
                Fill out the form below and our team will contact you to schedule a personalized demonstration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-mono text-sm">
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-mono text-sm">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@organization.mil"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-mono text-sm">
                      Phone Number
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization" className="font-mono text-sm">
                      Organization
                    </Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="organization"
                        type="text"
                        placeholder="Military Unit / Academy"
                        value={formData.organization}
                        onChange={(e) => handleChange("organization", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role" className="font-mono text-sm">
                      Your Role
                    </Label>
                    <Input
                      id="role"
                      type="text"
                      placeholder="Training Officer / Instructor"
                      value={formData.role}
                      onChange={(e) => handleChange("role", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredDate" className="font-mono text-sm">
                      Preferred Date
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => handleChange("preferredDate", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-mono text-sm">
                    Additional Information
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your training requirements, number of cadets, specific features you're interested in..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={5}
                    className="font-mono"
                  />
                </div>

                <Button type="submit" className="w-full" variant="default">
                  Submit Demo Request
                </Button>
              </form>

              <div className="mt-6 p-4 bg-secondary/50 border border-border rounded-lg">
                <p className="text-xs text-muted-foreground font-mono text-center">
                  Our team typically responds within 24-48 hours. For urgent requests, please contact us directly.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RequestDemo;





