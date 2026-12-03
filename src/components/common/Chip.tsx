import { techIcons } from '@/lib/techIcons';

export function Chip({ label }: { label: string }) {
  const tech = techIcons[label];
  const Icon = tech?.Icon;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-foreground/[0.06] text-foreground/80">
      {Icon && <Icon className="size-3.5 opacity-80" aria-hidden />}
      {label}
    </span>
  );
}
