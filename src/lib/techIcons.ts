import type { IconType } from 'react-icons';
import {
  SiDocker, SiExpress, SiFramer, SiGit, SiGithub, SiGithubactions, SiJsonwebtokens,
  SiLinux, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiPhp, SiPostgresql, SiPrisma,
  SiRabbitmq, SiReact, SiRedis, SiRender, SiShopify, SiSupabase, SiSwagger, SiTailwindcss,
  SiTypescript, SiVercel, SiVitest, SiWhatsapp, SiZod,
} from 'react-icons/si';
import { FaAws, FaCubes, FaLayerGroup, FaLock, FaShieldAlt } from 'react-icons/fa';

export interface TechIcon {
  Icon: IconType;
  color: string;
}

/** Icone e cor de cada tecnologia exibida como chip. Itens sem entrada aparecem so com texto. */
export const techIcons: Record<string, TechIcon> = {
  'React': { Icon: SiReact, color: '#61DAFB' },
  'Next.js': { Icon: SiNextdotjs, color: '#FFFFFF' },
  'TypeScript': { Icon: SiTypescript, color: '#3178C6' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38BDF8' },
  'Framer Motion': { Icon: SiFramer, color: '#FFFFFF' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  'Express': { Icon: SiExpress, color: '#FFFFFF' },
  'JWT': { Icon: SiJsonwebtokens, color: '#D63AFF' },
  'Prisma': { Icon: SiPrisma, color: '#5A67D8' },
  'Zod': { Icon: SiZod, color: '#3E67B1' },
  'Clean Architecture': { Icon: FaLayerGroup, color: '#94A3B8' },
  'Repository Pattern': { Icon: FaCubes, color: '#94A3B8' },
  'PostgreSQL': { Icon: SiPostgresql, color: '#4169E1' },
  'MySQL': { Icon: SiMysql, color: '#4479A1' },
  'PHP': { Icon: SiPhp, color: '#777BB4' },
  'Docker': { Icon: SiDocker, color: '#2496ED' },
  'Docker Compose': { Icon: SiDocker, color: '#2496ED' },
  'Git': { Icon: SiGit, color: '#F05032' },
  'GitHub': { Icon: SiGithub, color: '#FFFFFF' },
  'GitHub Actions': { Icon: SiGithubactions, color: '#2088FF' },
  'Linux': { Icon: SiLinux, color: '#FCC624' },
  'Vercel': { Icon: SiVercel, color: '#FFFFFF' },
  'Render': { Icon: SiRender, color: '#46E3B7' },
  'Supabase': { Icon: SiSupabase, color: '#3ECF8E' },
  'Shopify Storefront API': { Icon: SiShopify, color: '#7AB55C' },
  'WhatsApp Cloud API': { Icon: SiWhatsapp, color: '#25D366' },
  'AWS (fundamentos)': { Icon: FaAws, color: '#FF9900' },
  'bcrypt': { Icon: FaLock, color: '#34D399' },
  'Rate limiting': { Icon: FaShieldAlt, color: '#F87171' },
  'Helmet': { Icon: FaShieldAlt, color: '#FBBF24' },
  'SQL Injection': { Icon: FaShieldAlt, color: '#F87171' },
  'IDOR': { Icon: FaShieldAlt, color: '#FBBF24' },
  'Vitest': { Icon: SiVitest, color: '#6E9F18' },
  'NestJS': { Icon: SiNestjs, color: '#E0234E' },
  'Swagger/OpenAPI': { Icon: SiSwagger, color: '#85EA2D' },
  'OpenAPI': { Icon: SiSwagger, color: '#85EA2D' },
  'Redis': { Icon: SiRedis, color: '#DC382D' },
  'RabbitMQ': { Icon: SiRabbitmq, color: '#FF6600' },
};
