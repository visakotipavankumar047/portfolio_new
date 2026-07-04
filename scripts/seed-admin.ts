import 'dotenv/config';
import { auth } from '../lib/auth';

async function seedAdmin() {
  try {
    console.log("Seeding admin user...");
    
    const email = 'pavan@admin.com';
    const password = 'Pavan@123';
    const name = 'Admin';
    
    const req = new Request("http://localhost:3000/api/auth/sign-up/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name })
    });
    
    const res = await auth.handler(req);
    
    if (res.status === 200) {
      console.log("Admin seeded successfully.");
    } else {
      const data = await res.json();
      console.log("Response:", data);
    }
    
  } catch (error) {
    console.error("Seed failed:", error);
  } finally {
    process.exit(0);
  }
}

seedAdmin();
