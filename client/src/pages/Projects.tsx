import ProjectCard from "@/components/ProjectCard";
import ecommerceImage from "@assets/generated_images/E-commerce_website_project_mockup_8ca92e65.png";
import taskAppImage from "@assets/generated_images/Mobile_task_app_project_1f70bbc4.png";
import dashboardImage from "@assets/generated_images/Business_dashboard_project_mockup_489984a7.png";
import portfolioImage from "@assets/generated_images/Portfolio_gallery_website_project_9fd21e2d.png";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A fully responsive online store with cart management, product filtering, and secure checkout integration.",
      image: ecommerceImage,
      techStack: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Task Management App",
      description: "Mobile-first task manager with drag-and-drop functionality, team collaboration, and real-time updates.",
      image: taskAppImage,
      techStack: ["React Native", "Firebase", "Redux"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Business Dashboard",
      description: "Analytics dashboard with interactive charts, data visualization, and comprehensive reporting features.",
      image: dashboardImage,
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Portfolio Gallery",
      description: "Creative portfolio website with masonry layout, smooth animations, and optimized image loading.",
      image: portfolioImage,
      techStack: ["React", "Tailwind CSS", "Framer Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
  ];

  return (
    <div className="min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight" data-testid="text-projects-title">
              My Projects
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my recent web development and design work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
