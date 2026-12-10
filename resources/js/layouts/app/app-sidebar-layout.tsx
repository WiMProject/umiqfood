import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { Sparkles } from '@/components/ui/sparkles';
import type { AppLayoutProps } from '@/types';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent
                variant="sidebar"
                className="relative isolate min-w-0 overflow-x-clip md:mt-0! md:mr-0!"
            >
                <Sparkles
                    className="pointer-events-none fixed inset-0 -z-10 opacity-60"
                    particleDensity={50}
                    speed={0.28}
                />
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                {children}
            </AppContent>
        </AppShell>
    );
}
