import { Experience } from "@/components/sections/experience";
import { getExperience } from "@/lib/queries";
import { Experience as ExperienceType } from "@/types";

export const revalidate = 3600;

export default async function ExperiencePage() {
  let experience: ExperienceType[] = [];
  try {
    experience = await getExperience();
  } catch (err) {
    console.warn('⚠️ Supabase data fetch failed', err);
  }

  return <Experience experience={experience} />;
}
