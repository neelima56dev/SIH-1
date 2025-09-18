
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
import { useLanguage } from '@/hooks/use-language';

export default function NotificationsPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const notifications = [
    {
      id: 1,
      title: t('notifications.pestWarning'),
      description: t('notifications.pestDescription'),
      date: '2024-07-30',
      read: false,
    },
    {
      id: 2,
      title: t('notifications.weatherAlert'),
      description: t('notifications.weatherDescription'),
      date: '2024-07-30',
      read: false,
    },
    {
      id: 3,
      title: t('notifications.newAdvice'),
      description: t('notifications.newAdviceDescription'),
      date: '2024-07-29',
      read: true,
    },
    {
      id: 4,
      title: t('notifications.marketPrices'),
      description: t('notifications.marketPricesDescription'),
      date: '2024-07-28',
      read: true,
    },
  ];
  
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
              >
                <History />
                <span>{t('navigation.queryHistory')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => router.push('/notifications')}
                tooltip={t('navigation.notificationsTooltip')}
                isActive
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
              <h2 className="text-2xl font-bold mb-4">{t('notifications.title')}</h2>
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
