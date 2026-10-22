// Dados vindos dos READMEs do GitHub (gerados por scripts/sync-projects.ts).
// Se o arquivo estiver vazio ou faltar um campo, o site usa o valor escrito em projects.ts.
import raw from './projects.synced.json';
import { syncSources } from './sync';
import type { DiscoveredProject, ProfileFeatured, SyncedProject, SyncedShot, SyncedTests } from '@/lib/readmeSync';

export type SyncedFeatured = Omit<ProfileFeatured, 'cover'> & { cover?: SyncedShot };

interface SyncFile {
  generatedAt: string;
  projects: Record<string, SyncedProject & { readme?: string }>;
  discovered?: DiscoveredProject[];
  /** Vitrine do README do perfil do GitHub, na ordem em que aparece la. */
  profile?: { featured: SyncedFeatured[]; readme?: string };
}

export const synced = raw as SyncFile;

/** Destaques do README do perfil (vazio se nunca sincronizou). */
export const profileFeatured: SyncedFeatured[] = synced.profile?.featured ?? [];

/** Repositorios publicos novos, descobertos automaticamente (mais recentes primeiro). */
// Um repositorio que virou projeto curado nunca aparece duas vezes, mesmo antes da proxima sincronizacao.
export const discovered: DiscoveredProject[] = (synced.discovered ?? []).filter(
  (d) => !syncSources.some((s) => s.repo.toLowerCase() === d.repo.toLowerCase()),
);

export const syncedTests: SyncedTests | undefined = synced.projects.syre?.tests;

export const testsPoint = (t: SyncedTests) =>
  `${t.total} testes: ${t.backend} no back-end contra PostgreSQL real e ${t.frontend} no front-end com Testing Library.`;
