import { Hero } from "@/components/sections/hero";
import { HomeAbout } from "@/components/sections/home-about";
import { getProfile } from "@/lib/queries";

export const revalidate = 3600;

export default async function Home() {
  let profile = null;
  try {
    profile = await getProfile();
  } catch (err) {
    console.warn('⚠️ Supabase data fetch failed', err);
  }

  return (
    <>
      <Hero />
      <HomeAbout profile={profile} />
    </>
  );
}
