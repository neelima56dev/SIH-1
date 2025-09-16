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
import {
  MessageSquare,
  History,
  Bell,
  ArrowRight,
  User,
  Phone,
  BookOpenCheck,
} from 'lucide-react';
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
    className="hover:bg-accent/10 transition-colors cursor-pointer group shadow-lg rounded-xl"
    onClick={onClick}
  >
    <CardHeader>
      <div className="flex flex-col items-center text-center gap-4">
        <div className="bg-primary/10 text-primary p-4 rounded-full">{icon}</div>
        <div>
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <CardDescription className="text-sm mt-1">
            {description}
          </CardDescription>
        </div>
      </div>
    </CardHeader>
  </Card>
);

export default function DashboardPage() {
  const router = useRouter();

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
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/schemes')}
                tooltip="Government Schemes"
              >
                <BookOpenCheck />
                <span>Schemes</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/profile')}
                tooltip="View your profile"
              >
                <User />
                <span>Profile</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton
                    onClick={() => router.push('/contact')}
                    tooltip="Contact Information"
                >
                    <Phone />
                    <span>Contact</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen bg-no-repeat bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1974&auto=format&fit=crop')"}}>
          <Header />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <div className="max-w-6xl mx-auto">
               <div className="text-center mb-12">
                 <h2 className="text-4xl font-bold text-primary-foreground mb-2">
                    Welcome to KrishiMitra!
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Your smart farming assistant. How can we help you today?
                  </p>
               </div>
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
                <DashboardCard
                  title="Ask a Query"
                  description="Get instant AI-powered advice."
                  icon={<MessageSquare className="h-10 w-10" />}
                  onClick={() => router.push('/ask')}
                />
                <DashboardCard
                  title="Query History"
                  description="Review your past conversations."
                  icon={<History className="h-10 w-10" />}
                  onClick={() => router.push('/history')}
                />
                <DashboardCard
                  title="Notifications"
                  description="Check alerts and updates."
                  icon={<Bell className="h-10 w-10" />}
                  onClick={() => router.push('/notifications')}
                />
                 <DashboardCard
                  title="Schemes"
                  description="View government schemes."
                  icon={<BookOpenCheck className="h-10 w-10" />}
                  onClick={() => router.push('/schemes')}
                />
                 <DashboardCard
                  title="Profile"
                  description="Manage your details."
                  icon={<User className="h-10 w-10" />}
                  onClick={() => router.push('/profile')}
                />
                <DashboardCard
                  title="Contact"
                  description="Find contact details."
                  icon={<Phone className="h-10 w-10" />}
                  onClick={() => router.push('/contact')}
                />
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
