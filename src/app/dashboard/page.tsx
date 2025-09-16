'use client';

import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Header } from '@/components/header';
import { MessageSquare, History, Bell } from 'lucide-react';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const DashboardCard = ({
  title,
  icon,
  onClick,
}: {
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
}) => (
  <Card
    className="hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
    onClick={onClick}
  >
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">...</div>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const router = useRouter();

  return (
    <SidebarProvider>
        <Sidebar>
        </Sidebar>
        <SidebarInset>
            <div className="flex flex-col h-screen">
                <Header />
                <main className="flex-1 p-4 md:p-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <DashboardCard
                        title="Ask a Query"
                        icon={<MessageSquare className="h-4 w-4 text-muted-foreground" />}
                        onClick={() => router.push('/ask')}
                    />
                    <DashboardCard
                        title="Query History"
                        icon={<History className="h-4 w-4 text-muted-foreground" />}
                        onClick={() => router.push('/history')}
                    />
                    <DashboardCard
                        title="Notifications"
                        icon={<Bell className="h-4 w-4 text-muted-foreground" />}
                        onClick={() => {
                        /* Placeholder for notifications functionality */
                        }}
                    />
                    </div>
                </div>
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>

  );
}
