
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Phone, LoaderCircle } from 'lucide-react';
import Image from 'next/image';
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  const [language, setLanguage] = useState('en');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Set up reCAPTCHA verifier
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        }
      });
    }
  }, []);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    try {
      localStorage.setItem('krishi-lang', lang);
    } catch (error) {
      console.error('Could not save language preference:', error);
    }
  };

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast({
        title: 'Invalid Phone Number',
        description: 'Please enter a valid phone number.',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    try {
      const formattedPhoneNumber = `+91${phoneNumber}`; // Assuming Indian numbers
      const appVerifier = window.recaptchaVerifier;
      const confirmation = await signInWithPhoneNumber(auth, formattedPhoneNumber, appVerifier);
      setConfirmationResult(confirmation);
      toast({
        title: 'OTP Sent',
        description: 'An OTP has been sent to your phone number.',
      });
    } catch (error) {
      console.error("Error sending OTP: ", error);
      toast({
        title: 'Failed to Send OTP',
        description: 'Please check the phone number or try again later. You may need to configure test phone numbers in Firebase.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length < 6) {
       toast({
        title: 'Invalid OTP',
        description: 'Please enter a valid 6-digit OTP.',
        variant: 'destructive'
      });
      return;
    }
    if (!confirmationResult) {
        toast({
            title: 'Verification Failed',
            description: 'Please request an OTP first.',
            variant: 'destructive',
        });
        return;
    }

    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      toast({
        title: 'Login Successful!',
        description: 'Welcome to KrishiMitra.',
      });
      router.push('/dashboard');
    } catch (error) {
      console.error("Error verifying OTP: ", error);
      toast({
        title: 'Invalid OTP',
        description: 'The OTP you entered is incorrect. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleGuestLogin = () => {
    toast({
      title: 'Welcome, Guest!',
      description: 'You are now exploring the app as a guest.',
    });
    router.push('/dashboard');
  }

  const emblemVariants = {
    hidden: { opacity: 0, x: 0 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 80, damping: 12 } },
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4 bg-no-repeat bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974&auto=format&fit=crop')"}}>
       <div id="recaptcha-container"></div>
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
            KrishiMitra
          </CardTitle>
          <CardDescription>
            Your AI Farming Assistant. Please log in to continue.
          </CardDescription>
        </CardHeader>
        <form onSubmit={(e) => e.preventDefault()}>
          <CardContent className="space-y-4 px-6">
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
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
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="flex gap-2">
                <div className="relative flex-grow">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter phone number"
                      required
                      className="pl-10"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      disabled={loading || !!confirmationResult}
                    />
                </div>
                 <Button onClick={handleSendOtp} disabled={loading || !!confirmationResult}>
                    {loading ? <LoaderCircle className="animate-spin" /> : 'Send OTP'}
                </Button>
              </div>
            </div>
             {confirmationResult && (
              <div className="space-y-2">
                <Label htmlFor="otp">OTP</Label>
                <Input id="otp" type="text" placeholder="Enter OTP" required value={otp} onChange={(e) => setOtp(e.target.value)} disabled={loading} />
              </div>
            )}
          </CardContent>
          <CardFooter className="flex-col gap-4 px-6 pb-6">
            <Button onClick={handleVerifyOtp} className="w-full" disabled={loading || !confirmationResult}>
               {loading ? <LoaderCircle className="animate-spin" /> : 'Login with OTP'}
            </Button>
            <div className="relative w-full flex items-center">
              <Separator className="flex-grow" />
              <span className="mx-2 text-xs text-muted-foreground">OR</span>
              <Separator className="flex-grow" />
            </div>
            <Button onClick={handleGuestLogin} variant="outline" className="w-full">
              Continue as Guest
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
