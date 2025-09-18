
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

const initialMessages: Message[] = [
  {
    id: 'init',
    role: 'ai',
    content:
      'Hello! I am KrishiMitra, your AI assistant for farming. How can I help you today? You can ask me in English or Malayalam.',
  },
];

export default function AskPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [language, setLanguage] = useState('en-IN');
  const [location, setLocation] = useState('Detecting...');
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
    try {
      const storedLang = localStorage.getItem('krishi-lang');
      if (storedLang) {
        setLanguage(storedLang);
      }
    } catch (error) {
        console.error("Could not retrieve language preference:", error);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation(
          `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`
        );
      },
      () => {
        setLocation('Permission denied');
      }
    );
  }, []);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    try {
      localStorage.setItem('krishi-lang', lang);
    } catch (error) {
      console.error('Could not save language preference:', error);
    }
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
      const history: Conversation[] = JSON.parse(
        localStorage.getItem('krishi-history') || '[]'
      );
      history.unshift(newConversation);
      localStorage.setItem('krishi-history', JSON.stringify(history));
    } catch (error) {
      console.error('Could not save to history:', error);
    }

    setMessages((prev) => [...prev, userMessage, aiResponse]);
  };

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
                isActive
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
          <SidebarSeparator />
          <div className="p-4 space-y-4">
            <h2 className="text-lg font-semibold font-headline -mx-4 px-4 -mb-2">
              Farm Context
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
                <CardTitle>Current Conditions</CardTitle>
                <CardDescription>Mock data for demonstration.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />{' '}
                  <span>{location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CloudSun className="w-4 h-4 text-muted-foreground" />{' '}
                  <span>Sunny, 32°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wheat className="w-4 h-4 text-muted-foreground" />{' '}
                  <span>Rice, Coconut</span>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-md rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-4 h-4" /> Language
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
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
