import { auth } from "@/lib/auth";
import Sidebar from "@/components/dashboard/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // No session means we're on the login page (middleware guards everything else).
  // Render children without sidebar so the login form shows full-screen.
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar username={session.user?.name ?? "Admin"} />
      <main className="flex-1 bg-slate-50 min-h-screen overflow-auto p-8">
        {children}
      </main>
    </div>
  );
}
