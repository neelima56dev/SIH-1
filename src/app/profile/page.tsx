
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
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { User, MapPin, Wheat, Pencil, Save, X, MessageSquare, History, Bell, Phone, BookOpenCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/hooks/use-language';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

const defaultProfile = {
  name: 'Farmer John',
  location: 'Kerala, India',
  crops: 'Rice, Coconut, Spices',
};

const guestProfile = {
  name: 'Guest',
  location: 'Not specified',
  crops: 'Not specified',
};


export default function ProfilePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState(guestProfile);
  const [tempProfile, setTempProfile] = useState(profile);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // You might want to fetch user-specific profile data from a database here
        // For now, we'll use a default profile for logged-in users
        setProfile(defaultProfile);
      } else {
        setProfile(guestProfile);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
      setTempProfile(profile);
  },[profile])


  const handleEdit = () => {
    setTempProfile(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    // Here you would typically save the profile to your database
    setProfile(tempProfile);
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setTempProfile((prev) => ({ ...prev, [id]: value }));
  };

  const isGuest = !user;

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
                isActive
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
          <main
            className="flex-1 p-4 md:p-6 overflow-y-auto bg-no-repeat bg-cover bg-center"
            style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1559523173-b3604313b5fd?q=80&w=2070&auto=format&fit=crop')" }}
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-primary">{t('profile.title')}</h2>
                {!isEditing && (
                  <Button variant="outline" onClick={handleEdit} disabled={isGuest}>
                    <Pencil className="mr-2 h-4 w-4" /> {t('profile.editButton')}
                  </Button>
                )}
              </div>
              <Card className="shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                    {isEditing ? (
                       <div className="w-full">
                         <Label htmlFor="name" className="text-sm font-medium">{t('profile.nameLabel')}</Label>
                         <Input
                           id="name"
                           value={tempProfile.name}
                           onChange={handleInputChange}
                           className="text-2xl"
                         />
                       </div>
                    ) : (
                      <span className="text-2xl">{profile.name}</span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                      {t('profile.locationLabel')}
                    </h3>
                    {isEditing ? (
                      <Input
                        id="location"
                        value={tempProfile.location}
                        onChange={handleInputChange}
                        className="ml-7 w-auto"
                      />
                    ) : (
                      <p className="text-muted-foreground ml-7">
                        {profile.location}
                      </p>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                      <Wheat className="w-5 h-5 text-muted-foreground" />
                      {t('profile.cropsLabel')}
                    </h3>
                    {isEditing ? (
                      <Input
                        id="crops"
                        value={tempProfile.crops}
                        onChange={handleInputChange}
                        className="ml-7 w-auto"
                      />
                    ) : (
                      <p className="text-muted-foreground ml-7">
                        {profile.crops}
                      </p>
                    )}
                  </div>
                </CardContent>
                {isEditing && (
                  <CardFooter className="justify-end gap-2">
                    <Button variant="outline" onClick={handleCancel}>
                       <X className="mr-2 h-4 w-4" /> {t('profile.cancelButton')}
                    </Button>
                    <Button onClick={handleSave}>
                      <Save className="mr-2 h-4 w-4" /> {t('profile.saveButton')}
                    </Button>
                  </CardFooter>
                )}
              </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
