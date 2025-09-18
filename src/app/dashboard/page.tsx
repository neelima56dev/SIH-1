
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
import { useLanguage } from '@/hooks/use-language';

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
  const { t } = useLanguage();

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
        <div className="flex flex-col h-screen bg-no-repeat bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1974&auto=format&fit=crop')"}}>
          <Header />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <div className="max-w-6xl mx-auto">
               <div className="text-center mb-12">
                 <h2 className="text-4xl font-bold text-primary-foreground mb-2">
                    {t('dashboard.welcome')}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {t('dashboard.welcomeSubtitle')}
                  </p>
               </div>
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
                <DashboardCard
                  title={t('dashboard.askQueryTitle')}
                  description={t('dashboard.askQueryDescription')}
                  icon={<MessageSquare className="h-10 w-10" />}
                  onClick={() => router.push('/ask')}
                />
                <DashboardCard
                  title={t('dashboard.queryHistoryTitle')}
                  description={t('dashboard.queryHistoryDescription')}
                  icon={<History className="h-10 w-10" />}
                  onClick={() => router.push('/history')}
                />
                <DashboardCard
                  title={t('dashboard.notificationsTitle')}
                  description={t('dashboard.notificationsDescription')}
                  icon={<Bell className="h-10 w-10" />}
                  onClick={() => router.push('/notifications')}
                />
                 <DashboardCard
                  title={t('dashboard.schemesTitle')}
                  description={t('dashboard.schemesDescription')}
                  icon={<BookOpenCheck className="h-10 w-10" />}
                  onClick={() => router.push('/schemes')}
                />
                 <DashboardCard
                  title={t('dashboard.profileTitle')}
                  description={t('dashboard.profileDescription')}
                  icon={<User className="h-10 w-10" />}
                  onClick={() => router.push('/profile')}
                />
                <DashboardCard
                  title={t('dashboard.contactTitle')}
                  description={t('dashboard.contactDescription')}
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
