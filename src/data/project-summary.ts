import type { Project, ProjectCategory } from "./projects";

export type { ProjectCategory } from "./projects";

export const projectCategoryIds = [
  "finance", "data", "automation", "operations", "academic",
] as const satisfies readonly ProjectCategory[];

export type ProjectSummary = Pick<Project, "slug" | "title" | "category" | "shortDescription" | "image" | "featured" | "whatItShows" | "technologies" | "outcomes"> & {
  categories: ProjectCategory[];
  visualCount: number;
};
