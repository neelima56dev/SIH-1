
'use client';

import { Bell, LifeBuoy, ArrowLeft } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { SidebarTrigger } from './ui/sidebar';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/hooks/use-language';


export function Header() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card/80 backdrop-blur-sm px-4 md:px-6 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="Emblem of India"
            width={32}
            height={32}
          />
          <h1 className="text-xl font-bold tracking-tight font-headline text-primary">
            {t('appName')}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={t('navigation.notificationsTooltip')}>
              <Bell className="h-5 w-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">{t('notifications.title')}</h4>
                <p className="text-sm text-muted-foreground">
                  Latest alerts for your farm.
                </p>
              </div>
              <div className="grid gap-2">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
                  <div>
                    <p className="text-sm font-medium">{t('notifications.pestWarning')}</p>
                    <p className="text-sm text-muted-foreground">
                      {t('notifications.pestDescription')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
                  <div>
                    <p className="text-sm font-medium">{t('notifications.weatherAlert')}</p>
                    <p className="text-sm text-muted-foreground">
                      {t('notifications.weatherDescription')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <LifeBuoy className="mr-2 h-4 w-4" />
              Escalate
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('chat.escalateTitle')}</DialogTitle>
              <DialogDescription>
                {t('chat.escalateDescription')}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">{t('chat.cancelButton')}</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>{t('chat.confirmButton')}</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
