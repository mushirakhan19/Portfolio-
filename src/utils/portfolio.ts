import type { ApproachStage, ContactLinkItem, ProjectItem } from '../data/portfolio';

export function isValidHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function hasLiveWebsite(project: ProjectItem): project is ProjectItem & { liveUrl: string } {
  return isValidHttpUrl(project.liveUrl);
}

export function getProjectStatusLabel(project: ProjectItem): string {
  return hasLiveWebsite(project) ? 'Live Product' : 'Portfolio Project';
}

export function getProjectMetadata(project: ProjectItem): string {
  return `${project.category} · ${getProjectStatusLabel(project)}`;
}

export function formatApproachSequence(stages: readonly ApproachStage[]): string {
  return stages.map((stage) => stage.title).join(' → ');
}

export function isPlaceholderContact(link: ContactLinkItem): boolean {
  if (link.isPlaceholder) return true;
  if (!link.href || link.href.startsWith('#')) return true;
  if (link.href.includes('example.com') || link.href.includes('your-profile')) return true;
  return false;
}

export function clampStageIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (index < 0) return 0;
  if (index >= total) return total - 1;
  return index;
}

export function parseCaseStudyRoute(hash: string): ProjectItem['id'] | null {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (normalized === 'work/jewellery' || normalized === 'work/zariyah') return 'jewellery';
  if (normalized === 'work/stayscope' || normalized === 'work/campusnest') return 'stayscope';
  if (normalized === 'work/scentaro') return 'scentaro';
  if (normalized === 'work/job-app' || normalized === 'work/jobapp') return 'job-app';
  return null;
}

export function buildCaseStudyHash(id: ProjectItem['id']): string {
  return `#/work/${id}`;
}

export function getAdjacentProjects(
  id: ProjectItem['id'],
  projects: readonly ProjectItem[],
): { prev: ProjectItem; next: ProjectItem } | null {
  if (projects.length === 0) return null;
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return { prev, next };
}

