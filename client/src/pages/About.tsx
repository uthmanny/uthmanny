import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SkillBadge from "@/components/SkillBadge";
import { Download, Code2, Palette, Globe, Database, GitBranch, Figma } from "lucide-react";
import { SiReact, SiTailwindcss, SiNodedotjs, SiMongodb, SiGit, SiFigma } from "react-icons/si";
import profileImage from "@assets/generated_images/Professional_developer_headshot_portrait_14439014.png";

export default function About() {
  const skills = [
    "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js",
    "Tailwind CSS", "Node.js", "Express", "MongoDB", "PostgreSQL",
    "Git", "Figma", "UI/UX Design", "Responsive Design", "RESTful APIs"
  ];

  const tools = [
    { name: "React", icon: SiReact },
    { name: "Tailwind", icon: SiTailwindcss },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Git", icon: SiGit },
    { name: "Figma", icon: SiFigma },
  ];

  const education = [
    {
      title: "Full Stack Web Development Bootcamp",
      institution: "Tech Academy",
      year: "2022",
    },
    {
      title: "UI/UX Design Certification",
      institution: "Design Institute",
      year: "2021",
    },
  ];

  const handleDownloadResume = () => {
    console.log("Resume download triggered");
  };

  return (
    <div className="min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight" data-testid="text-about-title">
              About Me
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about creating beautiful digital experiences
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden">
                <img
                  src={profileImage}
                  alt="Professional profile"
                  className="w-full h-auto object-cover"
                  data-testid="img-about-profile"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-heading font-semibold" data-testid="text-bio-title">
                  Hi, I'm a Web Developer & Designer
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed" data-testid="text-bio">
                  <p>
                    With a passion for crafting exceptional digital experiences, I specialize in building modern, 
                    responsive websites that combine beautiful design with robust functionality.
                  </p>
                  <p>
                    My approach focuses on understanding client needs and translating them into elegant solutions 
                    that not only look great but also deliver real value to users and businesses.
                  </p>
                  <p>
                    I believe in clean code, intuitive interfaces, and continuous learning to stay at the forefront 
                    of web development trends and best practices.
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                className="gap-2"
                onClick={handleDownloadResume}
                data-testid="button-download-resume"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center" data-testid="text-skills-title">
              Skills & Technologies
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center" data-testid="text-tools-title">
              Tools I Use
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
              {tools.map((tool) => (
                <Card key={tool.name} className="hover-elevate transition-all duration-300" data-testid={`card-tool-${tool.name.toLowerCase()}`}>
                  <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
                    <tool.icon className="h-10 w-10 md:h-12 md:w-12" />
                    <p className="text-sm font-medium text-center">{tool.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-center" data-testid="text-education-title">
              Education & Certifications
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {education.map((edu, index) => (
                <Card key={index} data-testid={`card-education-${index}`}>
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div className="space-y-1 flex-1">
                        <h3 className="text-lg md:text-xl font-semibold" data-testid={`text-education-title-${index}`}>
                          {edu.title}
                        </h3>
                        <p className="text-muted-foreground" data-testid={`text-education-institution-${index}`}>
                          {edu.institution}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`text-education-year-${index}`}>
                          {edu.year}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
