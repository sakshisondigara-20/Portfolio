import { activeProfile } from "../content";
export type { Project, ProjectMetric, ProjectSection } from "../content";

export const projects = activeProfile.work.projects;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % projects.length;

  return projects[nextIndex];
}
