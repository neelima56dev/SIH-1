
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
import { useLanguage } from '@/hooks/use-language';
import { auth } from '@/lib/firebase';
import type { User as FirebaseUser } from 'firebase/auth';

export default function HistoryPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [pastQueries, setPastQueries] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setIsLoading(true);
    try {
      const historyKey = user ? `krishi-history-${user.uid}` : 'krishi-history-guest';
      const storedHistory = localStorage.getItem(historyKey);
      if (storedHistory) {
        setPastQueries(JSON.parse(storedHistory));
      } else {
        setPastQueries([]);
      }
    } catch (error) {
      console.error("Could not retrieve history:", error);
      setPastQueries([]);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-lg font-semibold font-headline">{t('navigation.title')}</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/ask')}
                tooltip={t('navigation.askQueryTooltip')}
              >
                <MessageSquare />
                <span>{t('navigation.askQuery')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/history')}
                tooltip={t('navigation.queryHistoryTooltip')}
                isActive
              >
                <History />
                <span>{t('navigation.queryHistory')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/notifications')}
                tooltip={t('navigation.notificationsTooltip')}
              >
                <Bell />
                <span>{t('navigation.notifications')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/schemes')}
                tooltip={t('navigation.schemesTooltip')}
              >
                <BookOpenCheck />
                <span>{t('navigation.schemes')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/profile')}
                tooltip={t('navigation.profileTooltip')}
              >
                <User />
                <span>{t('navigation.profile')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton
                    onClick={() => router.push('/contact')}
                    tooltip={t('navigation.contactTooltip')}
                >
                    <Phone />
                    <span>{t('navigation.contact')}</span>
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
              <h2 className="text-2xl font-bold mb-4">{t('history.title')}</h2>
              <div className="space-y-4">
                {isLoading ? (
                  <p>{t('history.loading')}</p>
                ) : pastQueries.length === 0 ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('history.noHistoryTitle')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{t('history.noHistoryDescription')}</p>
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
