'use client';
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/user-nav";
import { useIsMobile } from "@/hooks/use-mobile";
import { mockHealthLogs } from "@/lib/data";

export function AppHeader() {
  const isMobile = useIsMobile();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        {(isMobile) && <SidebarTrigger />}
      </div>
      <div className="flex items-center gap-4">
        <UserNav logs={mockHealthLogs} />
      </div>
    </header>
  );
}
