import { Github, Linkedin, Mail } from "lucide-react";
import { SiFiverr } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub", testId: "link-github" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", testId: "link-linkedin" },
    { icon: SiFiverr, href: "https://fiverr.com", label: "Fiverr", testId: "link-fiverr" },
    { icon: Mail, href: "mailto:contact@example.com", label: "Email", testId: "link-email" },
  ];

  return (
    <footer className="border-t py-12 bg-background transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={social.testId}
                aria-label={social.label}
              >
                <Button size="icon" variant="ghost" className="rounded-full w-12 h-12">
                  <social.icon className="h-5 w-5" />
                </Button>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <a href="/" className="hover:text-foreground transition-colors" data-testid="link-footer-home">
              Home
            </a>
            <span>•</span>
            <a href="/about" className="hover:text-foreground transition-colors" data-testid="link-footer-about">
              About
            </a>
            <span>•</span>
            <a href="/projects" className="hover:text-foreground transition-colors" data-testid="link-footer-projects">
              Projects
            </a>
            <span>•</span>
            <a href="/contact" className="hover:text-foreground transition-colors" data-testid="link-footer-contact">
              Contact
            </a>
          </div>

          <p className="text-sm text-muted-foreground text-center" data-testid="text-copyright">
            © {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
