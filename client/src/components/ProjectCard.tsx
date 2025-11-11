import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  techStack,
  liveUrl,
  githubUrl,
}: ProjectCardProps) {
  return (
    <Card className="overflow-hidden group hover-elevate transition-all duration-300" data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-video overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          data-testid={`img-project-${title.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl md:text-2xl" data-testid={`text-project-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground leading-relaxed" data-testid={`text-project-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs" data-testid={`badge-tech-${tech.toLowerCase()}`}>
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1" data-testid={`link-live-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Button variant="default" className="w-full gap-2">
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </Button>
          </a>
        )}
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1" data-testid={`link-github-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Button variant="outline" className="w-full gap-2">
              <Github className="h-4 w-4" />
              GitHub
            </Button>
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
