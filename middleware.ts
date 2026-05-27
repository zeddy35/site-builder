import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isAuthenticated = !!req.auth;
  const isLoginPage = pathname === "/dashboard/login";

  if (!isAuthenticated && !isLoginPage) {
    return Response.redirect(new URL("/dashboard/login", req.nextUrl));
  }
  if (isAuthenticated && isLoginPage) {
    return Response.redirect(new URL("/dashboard", req.nextUrl));
  }
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
