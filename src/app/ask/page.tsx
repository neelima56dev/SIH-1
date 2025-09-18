
'use client';

import { useState, useEffect, useOptimistic, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getAIResponse } from '../actions';
import type { Message } from '../actions';
import type { Conversation } from '@/lib/types';
import { ChatInput } from '@/components/chat-input';
import { ChatMessage } from '@/components/chat-message';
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
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  MapPin,
  CloudSun,
  Wheat,
  Languages,
  History,
  Bell,
  MessageSquare,
  User,
  Phone,
  BookOpenCheck
} from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLanguage } from '@/hooks/use-language';
import { auth } from '@/lib/firebase';
import type { User as FirebaseUser } from 'firebase/auth';

export default function AskPage() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [location, setLocation] = useState(t('ask.detectingLocation'));
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [optimisticMessages, addOptimisticMessage] = useOptimistic<
    Message[],
    Message
  >(messages, (state, newMessage) => [...state, newMessage]);
  const farmContextImage = PlaceHolderImages.find(
    (p) => p.id === 'farm-context-image'
  );
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setMessages([
      {
        id: 'init',
        role: 'ai',
        content: t('ask.initialMessage'),
      },
    ]);
  }, [t]);


  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation(
          `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`
        );
      },
      () => {
        setLocation(t('ask.permissionDenied'));
      }
    );
  }, [t]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [optimisticMessages]);

  const handleFormAction = async (formData: FormData) => {
    const query = formData.get('query') as string;
    if (!query.trim()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: query,
    };

    addOptimisticMessage(userMessage);
    formRef.current?.reset();

    let langName = 'English';
    if (language === 'ml-IN') {
      langName = 'Malayalam';
    } else if (language === 'hi-IN') {
      langName = 'Hindi';
    }

    const aiResponse = await getAIResponse(query, langName, location);

    // Save to history
    const newConversation: Conversation = {
      id: crypto.randomUUID(),
      query: userMessage.content,
      answer: aiResponse.content,
      date: new Date().toISOString(),
    };
    try {
      const historyKey = user ? `krishi-history-${user.uid}` : 'krishi-history-guest';
      const history: Conversation[] = JSON.parse(
        localStorage.getItem(historyKey) || '[]'
      );
      history.unshift(newConversation);
      localStorage.setItem(historyKey, JSON.stringify(history));
    } catch (error) {
      console.error('Could not save to history:', error);
    }

    setMessages((prev) => [...prev, userMessage, aiResponse]);
  };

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
                isActive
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
          <SidebarSeparator />
          <div className="p-4 space-y-4">
            <h2 className="text-lg font-semibold font-headline -mx-4 px-4 -mb-2">
              {t('ask.farmContextTitle')}
            </h2>
            <Card className="shadow-md rounded-xl">
              {farmContextImage && (
                <Image
                  src={farmContextImage.imageUrl}
                  alt={farmContextImage.description}
                  data-ai-hint={farmContextImage.imageHint}
                  width={300}
                  height={200}
                  className="rounded-t-lg w-full h-auto object-cover"
                />
              )}
              <CardHeader>
                <CardTitle>{t('ask.currentConditionsTitle')}</CardTitle>
                <CardDescription>{t('ask.mockDataDescription')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />{' '}
                  <span>{location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CloudSun className="w-4 h-4 text-muted-foreground" />{' '}
                  <span>{t('ask.weather')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wheat className="w-4 h-4 text-muted-foreground" />{' '}
                  <span>{t('ask.crops')}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-md rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-4 h-4" /> {t('ask.languageTitle')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('ask.selectLanguagePlaceholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-IN">English</SelectItem>
                    <SelectItem value="ml-IN">മലയാളം (Malayalam)</SelectItem>
                    <SelectItem value="hi-IN">हिन्दी (Hindi)</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </div>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen bg-no-repeat bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop')"}}>
          <Header />
          <main
            ref={scrollAreaRef}
            className="flex-1 overflow-y-auto p-4 md:p-6"
          >
            <div className="space-y-8 max-w-4xl mx-auto">
              {optimisticMessages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
            </div>
          </main>
          <div className="p-4 md:p-6 bg-card/80 border-t backdrop-blur-sm sticky bottom-0">
            <div className="max-w-4xl mx-auto">
              <ChatInput action={handleFormAction} ref={formRef} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
