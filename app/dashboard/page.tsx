import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { Sidebar, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';

export default function DashboardPage({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}

