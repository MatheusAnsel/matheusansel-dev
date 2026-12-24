// Monta todo o conteudo do site no idioma pedido. Em portugues, devolve exatamente o que esta em
// profile/content/projects/stack; em ingles, aplica en.ts por cima mantendo links, ordem, ids,
// tecnologias e capturas (que vem da sincronizacao com o GitHub).

import {
  aboutContent,
  contactContent,
  experienceContent,
  heroContent,
  moreProjectsContent,
  compactProjectsContent,
  projectsContent,
  qualityContent,
  securityContent,
  stackContent,
  uiText,
  whatsappContent,
  whatsappLink,
} from './content';
import { aboutBullets, allCvOptions, certifications, cvOptions, developerInfo, education, experience, workStyle } from './profile';
import { moreProjects, projects, type Project, type Shot } from './projects';
import { ciSteps, qualityStats, qualityTools, securityStages, stackLayers } from './stack';
import { footerText, headerCv, navLinks } from './navigation';
import { syncedTests } from './synced';
import * as en from './en';
import { servicesContent } from './services';
import type { Lang } from '@/lib/lang';

const ptContent = {
  lang: 'pt' as Lang,
  developerInfo,
  aboutBullets,
  workStyle,
  experience,
  education,
  certifications,
  allCvOptions,
  cvOptions,
  heroContent,
  projectsContent,
  moreProjectsContent,
  compactProjectsContent,
  stackContent,
  securityContent,
  qualityContent,
  experienceContent,
  aboutContent,
  contactContent,
  whatsappContent,
  whatsappHref: whatsappLink(whatsappContent.message),
  services: servicesContent.pt,
  servicesWhatsappHref: whatsappLink(servicesContent.pt.whatsapp.message),
  uiText,
  navLinks,
  headerCv,
  footerText,
  projects,
  moreProjects,
  stackLayers,
  securityStages,
  qualityStats,
  qualityTools,
  ciSteps,
};

export type SiteContent = typeof ptContent;

const altFor = <T extends { alt: string }>(s: T): T => ({ ...s, alt: en.altEn[s.alt] ?? s.alt });

function projectEn(p: Project): Project {
  const t = en.projectsEn[p.id];
  const tests = syncedTests; // copia local: o TypeScript estreita o tipo dentro do map
  if (!t) return { ...p, shots: p.shots?.map(altFor) };
  return {
    ...p,
    title: t.title ?? p.title,
    kicker: t.kicker,
    status: t.status,
    pitch: t.pitch,
    layersLabel: t.layersLabel ?? p.layersLabel,
    layers: t.layers ?? p.layers,
    findings: t.findings ?? p.findings,
    points:
      p.id === 'syre' && tests
        ? t.points.map((pt) => (pt.tag === 'Testes' ? { ...pt, text: en.testsPointEn(tests) } : pt))
        : t.points,
    shots: p.shots?.map((s: Shot) => altFor(s)),
    shotsCaption: t.shotsCaption ?? p.shotsCaption,
    note: t.note ?? p.note,
    result: t.result ?? p.result,
  };
}

function buildEn(): SiteContent {
  const hero = en.heroContentEn(qualityStats.total);
  return {
    lang: 'en',
    developerInfo: { ...developerInfo, ...en.developerInfoEn },
    aboutBullets: en.aboutBulletsEn,
    workStyle: en.workStyleEn,
    experience: en.experienceEn,
    education: en.educationEn,
    certifications: en.certificationsEn,
    allCvOptions: allCvOptions.map((cv) => ({ ...cv, ...en.cvOptionsEn[cv.id] })),
    cvOptions: cvOptions.map((c) => ({ ...c, ...en.cvOptionsEn[c.id] })),
    heroContent: {
      eyebrow: hero.eyebrow,
      proof: hero.proof,
      ctas: Object.fromEntries(
        Object.entries(heroContent.ctas).map(([k, v]) => [k, { ...v, label: hero.ctaLabels[k as keyof typeof hero.ctaLabels] }]),
      ) as typeof heroContent.ctas,
    },
    projectsContent: en.projectsContentEn,
    moreProjectsContent: en.moreProjectsContentEn,
    compactProjectsContent: en.compactProjectsContentEn,
    stackContent: en.stackContentEn,
    securityContent: en.securityContentEn,
    qualityContent: en.qualityContentEn,
    experienceContent: en.experienceContentEn,
    aboutContent: en.aboutContentEn,
    contactContent: en.contactContentEn,
    whatsappContent: en.whatsappContentEn,
    whatsappHref: whatsappLink(en.whatsappContentEn.message),
    services: servicesContent.en,
    servicesWhatsappHref: whatsappLink(servicesContent.en.whatsapp.message),
    uiText: en.uiTextEn,
    navLinks: navLinks.map((l) => ({ ...l, name: en.navNamesEn[l.href] ?? l.name })),
    headerCv: { ...headerCv, label: en.headerCvLabelEn },
    footerText: en.footerTextEn,
    projects: projects.map(projectEn),
    moreProjects: moreProjects.map((m) => ({
      ...m,
      pitch: en.moreProjectsEn[m.id]?.pitch ?? m.pitch,
      status: en.moreProjectsEn[m.id]?.status ?? en.discoveredStatusEn[m.status] ?? m.status,
      shots: m.shots?.map(altFor),
    })),
    stackLayers: stackLayers.map((l) => ({
      ...l,
      label: en.stackLayersEn[l.id]?.label ?? l.label,
      caption: en.stackLayersEn[l.id]?.caption ?? l.caption,
      nodes: l.nodes.map((n) => ({
        ...n,
        label: en.stackNodesEn[n.id]?.label ?? n.label,
        note: en.stackNodesEn[n.id]?.note ?? n.note,
      })),
    })),
    securityStages: en.securityStagesEn,
    qualityStats: {
      ...qualityStats,
      parts: qualityStats.parts.map((p, i) => ({ ...p, label: en.qualityPartsEn[i] ?? p.label })),
      source: en.qualitySourceEn,
    },
    qualityTools: en.qualityToolsEn,
    ciSteps: en.ciStepsEn,
  };
}

// Montado uma vez: o conteudo e estatico, so muda o idioma escolhido.
const enContent = buildEn();

export const contentFor = (lang: Lang): SiteContent => (lang === 'en' ? enContent : ptContent);
