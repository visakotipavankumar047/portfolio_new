import { Services } from "@/components/sections/services";
import { getServices } from "@/lib/queries";

export const revalidate = 3600;

export default async function ServicesPage() {
  let services = [];
  try {
    services = await getServices();
  } catch (err) {
    console.warn('⚠️ Supabase data fetch failed', err);
  }

  return <Services services={services} />;
}
