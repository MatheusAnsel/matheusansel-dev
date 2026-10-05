// Dados vindos dos READMEs do GitHub (gerados por scripts/sync-projects.ts).
// Se o arquivo estiver vazio ou faltar um campo, o site usa o valor escrito em projects.ts.
import raw from './projects.synced.json';
import type { DiscoveredProject, SyncedProject, SyncedTests } from '@/lib/readmeSync';

interface SyncFile {
  generatedAt: string;
  projects: Record<string, SyncedProject & { readme?: string }>;
  discovered?: DiscoveredProject[];
}

export const synced = raw as SyncFile;

/** Repositorios publicos novos, descobertos automaticamente (mais recentes primeiro). */
export const discovered: DiscoveredProject[] = synced.discovered ?? [];

export const syncedTests: SyncedTests | undefined = synced.projects.syre?.tests;

export const testsPoint = (t: SyncedTests) =>
  `${t.total} testes: ${t.backend} no back-end contra PostgreSQL real e ${t.frontend} no front-end com Testing Library.`;
