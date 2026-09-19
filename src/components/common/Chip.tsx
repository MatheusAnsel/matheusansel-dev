import { techIcons } from '@/lib/techIcons';

export function Chip({ label }: { label: string }) {
  const tech = techIcons[label];
  const Icon = tech?.Icon;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground border border-border">
      {Icon && <Icon className="size-3.5" style={{ color: tech.color }} aria-hidden />}
      {label}
    </span>
  );
}
