import { Github, Linkedin, Instagram, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile.png";

export const Hero = () => {
  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/beliver_sai_123?igsh=cDE1Yml6bGhtN2E5&utm_source=qr",
      label: "Instagram",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/saikumar-uttaravalli-5927b8182?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      label: "LinkedIn",
    },
    {
      icon: Phone,
      href: "https://wa.me/919346868793",
      label: "WhatsApp",
    },
    {
      icon: Mail,
      href: "mailto:Sai.uttaravalli@gmail.com",
      label: "Email",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30" 
        style={{ background: "var(--gradient-hero)" }}
      />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div 
            className="flex-1 text-center lg:text-left space-y-6 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              Hi, I'm{" "}
              <span 
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                style={{ background: "var(--gradient-primary)", backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent" }}
              >
                Saikumar
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground">
              Software Engineer | .NET Developer & Data Engineer
            </p>
            
            <p className="text-lg text-muted-foreground max-w-2xl">
              Passionate about building scalable applications and data pipelines. 
              Currently working at Wipro Limited with expertise in .NET, Azure, and AI/ML.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              {socialLinks.map((link) => (
                <Button
                  key={link.label}
                  variant="outline"
                  size="lg"
                  asChild
                  className="hover:scale-110 transition-transform"
                  style={{ transition: "var(--transition-smooth)" }}
                >
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <link.icon className="mr-2 h-5 w-5" />
                    {link.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
          
          <div 
            className="flex-1 flex justify-center animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative">
              <div 
                className="absolute inset-0 rounded-full blur-3xl opacity-50"
                style={{ background: "var(--gradient-primary)" }}
              />
              <img
                src={profileImage}
                alt="Saikumar Uttaravalli"
                className="relative rounded-full w-72 h-72 md:w-96 md:h-96 object-cover border-4 border-primary shadow-2xl"
                style={{ boxShadow: "var(--shadow-glow)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
