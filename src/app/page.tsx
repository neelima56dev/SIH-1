
'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Image from 'next/image';
import { useLanguage } from '@/hooks/use-language';

export default function LandingPage() {
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
  };

  const emblemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 80, damping: 12 } },
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4 bg-no-repeat bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974&auto=format&fit=crop')"}}>
      <Card className="w-full max-w-sm shadow-lg rounded-xl overflow-hidden">
        <CardHeader className="items-center text-center">
          <motion.div
            variants={emblemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="w-24 h-24 mb-4 flex items-center justify-center relative">
                 <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
                  alt="Emblem of India"
                  width={80}
                  height={80}
                  className="drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] z-10"
                />
            </div>
          </motion.div>
          <CardTitle className="text-2xl font-bold tracking-tight text-primary">
            {t('login.title')}
          </CardTitle>
          <CardDescription>
            {t('login.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-6 pb-6">
            <div className="space-y-2">
              <label htmlFor="language" className="text-sm font-medium">{t('login.languageLabel')}</label>
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger id="language">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en-IN">English</SelectItem>
                  <SelectItem value="ml-IN">മലയാളം (Malayalam)</SelectItem>
                  <SelectItem value="hi-IN">हिन्दी (Hindi)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex flex-col gap-4'>
                <Button onClick={() => router.push('/login')} className="w-full">
                    Login
                </Button>
                <Button onClick={() => router.push('/signup')} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    Sign Up
                </Button>
                 <div className="flex w-full items-center gap-4 my-2">
                    <div className="flex-grow border-t border-muted"></div>
                    <span className="text-xs text-muted-foreground">
                        {t('login.orSeparator')}
                    </span>
                    <div className="flex-grow border-t border-muted"></div>
                </div>
                <Button onClick={() => router.push('/dashboard')} variant="outline" className="w-full font-bold">
                {t('login.continueAsGuestButton')}
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
