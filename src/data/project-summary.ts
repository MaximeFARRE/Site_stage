import type { Project, ProjectCategory } from "./projects";

export type { ProjectCategory } from "./projects";

export type ProjectSummary = Pick<Project, "slug" | "title" | "category" | "shortDescription" | "image" | "featured" | "whatItShows" | "technologies" | "outcomes"> & { categories: ProjectCategory[] };
