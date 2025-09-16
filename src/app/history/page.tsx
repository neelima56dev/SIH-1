'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
import { type Conversation } from '@/lib/types';
import { format } from 'date-fns';
import { MessageSquare, History, Bell, User, Phone, BookOpenCheck } from 'lucide-react';

export default function HistoryPage() {
  const router = useRouter();
  const [pastQueries, setPastQueries] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('krishi-history');
      if (storedHistory) {
        setPastQueries(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Could not retrieve history:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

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
                isActive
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
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Query History</h2>
              <div className="space-y-4">
                {isLoading ? (
                  <p>Loading history...</p>
                ) : pastQueries.length === 0 ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>No History Found</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>You haven't asked any questions yet. Go to the "Ask Query" page to start.</p>
                    </CardContent>
                  </Card>
                ) : (
                  pastQueries.map((item) => (
                    <Card key={item.id}>
                      <CardHeader>
                        <CardTitle>{item.query}</CardTitle>
                        <CardDescription>
                          {format(new Date(item.date), 'PPP p')}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {item.answer}
                        </p>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
