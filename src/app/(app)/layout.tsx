import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = session.user
    ? {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image || undefined,
      }
    : null;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar for Desktop */}
      <Sidebar user={user} />

      {/* Main container */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        {/* Header - Desktop context actions (Top Right) */}
        <header className="hidden lg:flex items-center justify-end h-16 px-6 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-20 shrink-0">
          <ThemeToggle />
        </header>

        {/* Mobile header (included in MobileNav) */}
        <MobileNav />

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
