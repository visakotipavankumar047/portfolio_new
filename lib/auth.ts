import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
    database: new Pool({
        connectionString: process.env.DATABASE_URL
    }),
    emailAndPassword: {
        enabled: true
    },
    trustedOrigins: ["http://localhost:3000", "https://pavankumarportfolio.qzz.io", "https://portfolio.pavankumarvisakoti047.workers.dev"],
});
