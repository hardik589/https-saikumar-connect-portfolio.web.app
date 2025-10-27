import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Briefcase, GraduationCap } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A dedicated IT professional passionate about technology and continuous learning
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="hover:scale-105 transition-transform" style={{ transition: "var(--transition-smooth)" }}>
            <CardHeader>
              <Briefcase className="w-12 h-12 mb-2 text-primary" />
              <CardTitle>Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Wipro Limited</h3>
              <p className="text-sm text-muted-foreground mb-2">Software Engineer</p>
              <p className="text-sm text-muted-foreground">July 2022 - Present</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>• .NET application development</li>
                <li>• Data pipeline optimization</li>
                <li>• AI model training projects</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="hover:scale-105 transition-transform" style={{ transition: "var(--transition-smooth)" }}>
            <CardHeader>
              <GraduationCap className="w-12 h-12 mb-2 text-primary" />
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Andhra University</h3>
              <p className="text-sm text-muted-foreground mb-2">Bachelor of Computer Applications</p>
              <p className="text-sm text-muted-foreground">Graduated: 2022</p>
              <div className="mt-4">
                <p className="text-sm font-medium">Languages:</p>
                <p className="text-sm text-muted-foreground">English, Telugu, Hindi</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover:scale-105 transition-transform" style={{ transition: "var(--transition-smooth)" }}>
            <CardHeader>
              <Award className="w-12 h-12 mb-2 text-primary" />
              <CardTitle>Certifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li>
                  <p className="font-semibold">Azure Fundamentals</p>
                  <p className="text-muted-foreground">Microsoft Certified (AZ-900)</p>
                </li>
                <li>
                  <p className="font-semibold">SQL for Data Management</p>
                  <p className="text-muted-foreground">Certified Professional</p>
                </li>
                <li>
                  <p className="font-semibold">Generative AI</p>
                  <p className="text-muted-foreground">Concepts & Applications</p>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
