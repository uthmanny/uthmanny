import ProjectCard from '../ProjectCard';
import projectImage from '@assets/generated_images/E-commerce_website_project_mockup_8ca92e65.png';

export default function ProjectCardExample() {
  return (
    <div className="max-w-md">
      <ProjectCard
        title="E-Commerce Platform"
        description="A fully responsive online store with cart management, product filtering, and secure checkout."
        image={projectImage}
        techStack={["React", "Node.js", "MongoDB", "Stripe"]}
        liveUrl="https://example.com"
        githubUrl="https://github.com"
      />
    </div>
  );
}
