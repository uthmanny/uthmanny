import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import profileImage from "@assets/generated_images/Professional_developer_headshot_portrait_14439014.png";
import heroBackground from "@assets/generated_images/Hero_section_background_pattern_4f196251.png";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-5"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className={`relative max-w-7xl mx-auto px-6 md:px-8 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="space-y-8">
          <img
            src={profileImage}
            alt="Profile"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto object-cover border-4 border-background shadow-xl"
            data-testid="img-profile"
          />

          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight" data-testid="text-hero-title">
              Web Developer & Designer
            </h1>
            
            <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-tagline">
              I craft modern, functional, and user-friendly websites
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/contact" data-testid="link-hero-hire">
              <Button size="lg" className="text-lg px-8 py-6 shadow-lg">
                Hire Me
              </Button>
            </Link>
            <Link href="/projects" data-testid="link-hero-projects">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                View Projects
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-muted-foreground" data-testid="icon-scroll" />
        </div>
      </div>
    </div>
  );
}
