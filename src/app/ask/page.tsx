'use client';

import { useState, useEffect, useOptimistic, useRef } from 'react';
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
  SidebarProvider,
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
import { MapPin, CloudSun, Wheat, Languages } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const initialMessages: Message[] = [
  {
    id: 'init',
    role: 'ai',
    content:
      'Hello! I am Krishi Sahayak, your AI assistant for farming. How can I help you today? You can ask me in English or Malayalam.',
  },
];

export default function AskPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [language, setLanguage] = useState('en-IN'); // Malayalam: 'ml-IN', Hindi: 'hi-IN'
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

    const aiResponse = await getAIResponse(
      query,
      langName,
      location
    );
    
    // Save to history
    const newConversation: Conversation = {
        id: crypto.randomUUID(),
        query: userMessage.content,
        answer: aiResponse.content,
        date: new Date().toISOString(),
    };
    try {
        const history: Conversation[] = JSON.parse(localStorage.getItem('krishi-history') || '[]');
        history.unshift(newConversation);
        localStorage.setItem('krishi-history', JSON.stringify(history));
    } catch (error) {
        console.error("Could not save to history:", error);
    }
    
    setMessages((prev) => [...prev, userMessage, aiResponse]);
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-lg font-semibold font-headline">Farm Context</h2>
        </SidebarHeader>
        <SidebarContent className="p-4 space-y-4">
          <Card className="shadow-sm">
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
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-4 h-4" /> Language
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={language} onValueChange={setLanguage}>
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
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen">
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
