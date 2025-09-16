'use client';

import { Header } from '@/components/header';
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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { BellRing, Zap, MessageSquare, History, Bell, User, Phone, BookOpenCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

const notifications = [
  {
    id: 1,
    title: 'Pest Outbreak Warning',
    description: 'Aphids detected in your region. Check your crops.',
    date: '2024-07-30',
    read: false,
  },
  {
    id: 2,
    title: 'Weather Alert',
    description: 'Heavy rainfall expected tomorrow. Prepare your fields.',
    date: '2024-07-30',
    read: false,
  },
  {
    id: 3,
    title: 'New Advice Available',
    description: 'An expert has responded to your escalated query about soil health.',
    date: '2024-07-29',
    read: true,
  },
  {
    id: 4,
    title: 'Market Prices Updated',
    description: 'Local market prices for rice have increased by 5%.',
    date: '2024-07-28',
    read: true,
  },
];

export default function NotificationsPage() {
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
                isActive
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
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Notifications</h2>
              <div className="space-y-4">
                {notifications.map((item) => (
                  <Card key={item.id} className={item.read ? 'bg-card/60' : ''}>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className={`p-2 rounded-full ${item.read ? 'bg-muted' : 'bg-primary/10'}`}>
                        {item.read ? <BellRing className="w-5 h-5 text-muted-foreground" /> : <Zap className="w-5 h-5 text-primary" />}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <CardDescription>{item.date}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className={item.read ? 'text-muted-foreground' : ''}>
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
