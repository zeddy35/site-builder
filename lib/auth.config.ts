import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Edge-safe config — no Node.js-only imports (mongoose etc.)
export const authConfig = {
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize(credentials) {
        const username = credentials?.username;
        const password = credentials?.password;
        if (
          typeof username === "string" &&
          typeof password === "string" &&
          username === process.env.DASHBOARD_USERNAME &&
          password === process.env.DASHBOARD_PASSWORD
        ) {
          return { id: "1", name: username };
        }
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" as const },
  pages: { signIn: "/dashboard/login" },
  secret: process.env.NEXTAUTH_SECRET,
} satisfies NextAuthConfig;
