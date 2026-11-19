import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { useContent } from '@/hooks/useContent';

/** Seguranca, dentro de "Como construo": o caso do ITSM e, em uma linha cada, o resto. */
export function SecurityLayer() {
  const { securityContent, securityStages } = useContent();
  const cs = securityContent.caseStudy;
  const others = securityStages.flatMap((s) => s.items).filter((it) => it.where !== 'ITSM');
  return (
    <Reveal as="div" id="security" aria-labelledby="security-title" className="scroll-mt-28 tile p-7 md:p-9">
      <h3 id="security-title" className="text-3xl font-bold tracking-tight">{securityContent.title}</h3>
      <p className="mt-4 eyebrow">{cs.title}</p>
      <ul className="mt-3 grid gap-2 text-[0.9375rem]">
        {cs.items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
            <span className="text-foreground/90 leading-snug">{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 eyebrow">{securityContent.othersLabel}</p>
      <ul className="mt-3 grid gap-2 text-[0.9375rem]">
        {others.map((it) => (
          <li key={it.concept} className="flex items-start justify-between gap-4">
            <span className="text-foreground/90 leading-snug">{it.concept}</span>
            <span className="shrink-0 text-xs text-muted-foreground">{it.where}</span>
          </li>
        ))}
      </ul>
      <a
        href={cs.link.href}
        data-track="seguranca_itsm"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium hover:border-white transition-colors min-h-11"
      >
        {cs.link.label} <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </Reveal>
  );
}
