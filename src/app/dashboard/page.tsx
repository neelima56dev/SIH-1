'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { MessageSquare, History, Bell, ArrowRight } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const DashboardCard = ({
  title,
  description,
  icon,
  onClick,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
}) => (
  <Card
    className="hover:bg-accent/50 transition-colors cursor-pointer group"
    onClick={onClick}
  >
    <CardHeader>
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 text-primary p-3 rounded-md">{icon}</div>
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription className="text-sm mt-1">
            {description}
          </CardDescription>
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <Button variant="link" className="p-0 text-sm">
        Go to {title}{' '}
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const router = useRouter();
  const heroImage = PlaceHolderImages.find((p) => p.id === 'dashboard-hero');

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-lg font-semibold font-headline">Navigation</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/ask')}
                tooltip="Ask a new question"
              >
                <MessageSquare />
                <span>Ask Query</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/history')}
                tooltip="View past queries"
              >
                <History />
                <span>Query History</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/notifications')}
                tooltip="See your notifications"
              >
                <Bell />
                <span>Notifications</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <Card className="bg-card border-primary/20 overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                      <div className="p-8">
                        <h2 className="text-3xl font-bold text-primary mb-2">
                          Welcome, Farmer!
                        </h2>
                        <p className="text-muted-foreground mb-6">
                          Your AI-powered agricultural assistant is ready to help
                          you.
                        </p>
                        <Button
                          size="lg"
                          onClick={() => router.push('/ask')}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          Ask a New Query
                          <ArrowRight className="ml-2" />
                        </Button>
                      </div>
                      <div className="relative h-48 md:h-full">
                        {heroImage && (
                          <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            data-ai-hint={heroImage.imageHint}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                    </div>
                  </Card>
                </div>
                <div className="space-y-4">
                  <DashboardCard
                    title="Ask a Query"
                    description="Get instant AI-powered advice."
                    icon={<MessageSquare className="h-6 w-6" />}
                    onClick={() => router.push('/ask')}
                  />
                  <DashboardCard
                    title="Query History"
                    description="Review your past conversations."
                    icon={<History className="h-6 w-6" />}
                    onClick={() => router.push('/history')}
                  />
                  <DashboardCard
                    title="Notifications"
                    description="Check alerts and updates."
                    icon={<Bell className="h-6 w-6" />}
                    onClick={() => router.push('/notifications')}
                  />
                </div>
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
