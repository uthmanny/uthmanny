import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  skill: string;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <Badge variant="secondary" className="px-4 py-2 rounded-full" data-testid={`badge-skill-${skill.toLowerCase()}`}>
      {skill}
    </Badge>
  );
}
