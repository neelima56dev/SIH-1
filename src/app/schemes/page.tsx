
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
  CardFooter,
} from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { MessageSquare, History, Bell, User, Phone, BookOpenCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';


const schemes = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN Scheme',
    description: 'A government of India initiative that provides income support of up to ₹6,000 per year to all small and marginal farmer families.',
    imageId: 'scheme-pm-kisan',
    url: 'https://pmkisan.gov.in/'
  },
  {
    id: 'soil-health-card',
    title: 'Soil Health Card Scheme',
    description: 'A scheme to provide every farmer with a soil health card, which will contain soil nutrient status of his/her holding and advice on the dosage of fertilizers.',
    imageId: 'scheme-soil-health-card',
    url: 'https://soilhealth.dac.gov.in/'
  },
  {
    id: 'pm-fasal-bima',
    title: 'Pradhan Mantri Fasal Bima Yojana',
    description: 'An insurance service for farmers for their yields. It aims to provide a comprehensive insurance cover against failure of the crop thus helping in stabilising the income of the farmers.',
    imageId: 'scheme-pm-fasal-bima',
    url: 'https://pmfby.gov.in/'
  },
  {
    id: 'rashtriya-krishi-vikas-yojana',
    title: 'Rashtriya Krishi Vikas Yojana (RKVY)',
    description: 'This scheme aims to achieve 4% annual growth in the agriculture sector by ensuring a holistic development of agriculture and allied sectors.',
    imageId: 'scheme-rkv',
    url: 'https://rkvy.nic.in/'
  },
  {
    id: 'national-mission-for-sustainable-agriculture',
    title: 'National Mission for Sustainable Agriculture (NMSA)',
    description: 'NMSA aims to enhance agricultural productivity especially in rainfed areas focusing on integrated farming, water use efficiency, soil health management and synergizing resource conservation.',
    imageId: 'scheme-nmsa',
    url: 'https://nmsa.dac.gov.in/'
  }
]

export default function SchemesPage() {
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
                isActive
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
          <main className="flex-1 p-4 md:p-6 overflow-y-auto bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6">
                Government Schemes for Agriculture
              </h2>
              <div className="space-y-6">
                {schemes.map((scheme) => {
                    const image = PlaceHolderImages.find(p => p.id === scheme.imageId);
                    return (
                        <Card key={scheme.id} className="shadow-lg rounded-xl overflow-hidden flex flex-col">
                            {image && (
                                <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    data-ai-hint={image.imageHint}
                                    width={800}
                                    height={400}
                                    className="w-full h-48 object-cover"
                                />
                            )}
                            <div className='flex flex-col flex-grow'>
                                <CardHeader>
                                    <CardTitle>{scheme.title}</CardTitle>
                                </CardHeader>
                                <CardContent className='flex-grow'>
                                    <CardDescription>{scheme.description}</CardDescription>
                                </CardContent>
                                <CardFooter>
                                    <Button asChild variant="link" className='px-0'>
                                        <a href={scheme.url} target='_blank' rel='noopener noreferrer'>
                                            Learn More <ArrowRight className='ml-2 h-4 w-4'/>
                                        </a>
                                    </Button>
                                </CardFooter>
                            </div>
                        </Card>
                    )
                })}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
