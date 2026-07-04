import { Projects } from "@/components/sections/projects";
import { getProjects } from "@/lib/queries";
import { Project } from "@/types";

export const revalidate = 3600;

export default async function ProjectsPage() {
  let projects: Project[] = [];
  try {
    projects = await getProjects();
  } catch (err) {
    console.warn('⚠️ Supabase data fetch failed', err);
  }

  return <Projects projects={projects} />;
}
