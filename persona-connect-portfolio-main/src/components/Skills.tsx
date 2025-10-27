import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Database, Cloud, Brain } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Languages & Frameworks",
      skills: ["C#", "ASP.NET", ".NET Core", "JavaScript", "HTML", "CSS", "TypeScript"],
    },
    {
      icon: Database,
      title: "Data Engineering",
      skills: ["SQL", "ETL Processes", "Data Pipelines", "Business Intelligence"],
    },
    {
      icon: Cloud,
      title: "Tools & Platforms",
      skills: ["Visual Studio", "Git", "Azure", "Agile", "Scrum"],
    },
    {
      icon: Brain,
      title: "AI/ML",
      skills: ["AI Model Training", "Generative AI", "Machine Learning Basics"],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive expertise across development, data engineering, and AI
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title} 
              className="hover:shadow-xl transition-shadow"
              style={{ 
                transition: "var(--transition-smooth)",
                animationDelay: `${index * 0.1}s` 
              }}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary"
                      className="hover:scale-110 transition-transform cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
