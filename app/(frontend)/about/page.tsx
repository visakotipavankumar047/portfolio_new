import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { getProfile, getAchievements, getSkills } from "@/lib/queries";
import { Profile, Achievement, Skill } from "@/types";

// export const revalidate = 3600;

export default async function AboutPage() {
  let profile: Profile | null = null;
  let achievements: Achievement[] = [];
  let skills: Skill[] = [];
  try {
    [profile, achievements, skills] = await Promise.all([
      getProfile(),
      getAchievements(),
      getSkills(),
    ]);
  } catch (err) {
    console.warn('⚠️ Supabase data fetch failed', err);
  }

  return (
    <>
      <About profile={profile} achievements={achievements} />
      <Skills skills={skills} />
    </>
  );
}
