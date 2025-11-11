import SkillBadge from '../SkillBadge';

export default function SkillBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <SkillBadge skill="React" />
      <SkillBadge skill="TypeScript" />
      <SkillBadge skill="Tailwind CSS" />
      <SkillBadge skill="Node.js" />
    </div>
  );
}
