import type { Project, ProjectFilterGroup, ProjectStatus } from "../data/projects";

export const PROJECT_FILTERS: ProjectFilterGroup[] = [
  "All",
  "AI Products",
  "Client Platforms",
  "Automation",
];

export function filterProjects(
  items: Pick<Project, "filterGroup">[],
  group: ProjectFilterGroup
): number[] {
  const indexes: number[] = [];
  items.forEach((item, idx) => {
    if (group === "All" || item.filterGroup === group) {
      indexes.push(idx);
    }
  });
  return indexes;
}

export function filterProjectItems<T extends Pick<Project, "filterGroup">>(
  items: T[],
  group: ProjectFilterGroup
): T[] {
  if (group === "All") return items;
  return items.filter((item) => item.filterGroup === group);
}

export function countProjectsByGroup(
  items: Pick<Project, "filterGroup">[]
): Record<ProjectFilterGroup, number> {
  const counts: Record<ProjectFilterGroup, number> = {
    All: items.length,
    "AI Products": 0,
    "Client Platforms": 0,
    Automation: 0,
  };
  for (const item of items) {
    counts[item.filterGroup] += 1;
  }
  return counts;
}

export function filterProjectsByQuery<
  T extends Pick<Project, "title" | "tagline" | "category" | "stack" | "status">
>(items: T[], query: string): T[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return items;
  return items.filter((item) => {
    const haystack = [
      item.title,
      item.tagline,
      item.category,
      item.status ?? "",
      ...item.stack,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(trimmed);
  });
}

export function splitByStatus<T extends Pick<Project, "status">>(
  items: T[]
): { completed: T[]; inProgress: T[] } {
  const completed: T[] = [];
  const inProgress: T[] = [];
  for (const item of items) {
    const st: ProjectStatus = item.status === "In Progress" ? "In Progress" : "Completed";
    if (st === "In Progress") {
      inProgress.push(item);
    } else {
      completed.push(item);
    }
  }
  return { completed, inProgress };
}
