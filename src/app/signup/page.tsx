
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
import { Phone, LoaderCircle, User, Mail, KeyRound } from 'lucide-react';
import Image from 'next/image';
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/hooks/use-language';

export default function SignupPage() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1 for details, 2 for OTP
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        }
      });
    }
  }, []);

  const handleCreateAccountAndSendOtp = async () => {
    if (!name || !email || !password || !phoneNumber) {
        toast({
            title: 'Missing Fields',
            description: 'Please fill out all the fields.',
            variant: 'destructive',
        });
        return;
    }
     if (phoneNumber.length < 10) {
      toast({
        title: t('login.invalidPhoneTitle'),
        description: t('login.invalidPhoneDescription'),
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    try {
        // 1. Create user with email and password
        await createUserWithEmailAndPassword(auth, email, password);

        // 2. Send phone verification OTP
        const formattedPhoneNumber = `+91${phoneNumber}`;
        const appVerifier = window.recaptchaVerifier;
        const confirmation = await signInWithPhoneNumber(auth, formattedPhoneNumber, appVerifier);
        
        setConfirmationResult(confirmation);
        setStep(2); // Move to OTP verification step
        toast({
            title: t('login.otpSentTitle'),
            description: t('login.otpSentDescription'),
        });
    } catch (error: any) {
        console.error("Error creating account or sending OTP: ", error);
        let errorMessage = 'An error occurred. Please try again.';
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'This email is already in use. Please log in or use a different email.';
        } else if (error.code === 'auth/weak-password') {
            errorMessage = 'The password is too weak. Please choose a stronger password.';
        }
        
        toast({
            title: 'Sign Up Failed',
            description: errorMessage,
            variant: 'destructive',
        });

        if (typeof window !== 'undefined' && window.recaptchaVerifier) {
            window.recaptchaVerifier.render().then((widgetId: any) => {
                if (window.grecaptcha) {
                    window.grecaptcha.reset(widgetId);
                }
            });
        }
    } finally {
        setLoading(false);
    }
  }


  const handleVerifyOtp = async () => {
    if (!otp || otp.length < 6) {
       toast({
        title: t('login.invalidOtpTitle'),
        description: t('login.invalidOtpDescription'),
        variant: 'destructive'
      });
      return;
    }
    if (!confirmationResult) {
        toast({
            title: t('login.verificationFailedTitle'),
            description: t('login.verificationFailedDescription'),
            variant: 'destructive',
        });
        return;
    }

    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      // Phone is now linked to the user created in the previous step
      toast({
        title: 'Sign Up Successful!',
        description: 'Welcome to KrishiMitra.',
      });
      router.push('/dashboard');
    } catch (error) {
      console.error("Error verifying OTP: ", error);
      toast({
        title: t('login.invalidOtpTitle'),
        description: t('login.invalidOtpIncorrectDescription'),
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const emblemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 80, damping: 12 } },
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
            Sign Up
          </CardTitle>
          <CardDescription>
            {step === 1 ? 'Create an account to get started.' : 'Verify your phone number.'}
          </CardDescription>
        </CardHeader>
        <form onSubmit={(e) => {
            e.preventDefault();
            if(step === 1) {
                handleCreateAccountAndSendOtp();
            } else {
                handleVerifyOtp();
            }
        }}>
          <CardContent className="space-y-4 px-6">
            {step === 1 ? (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required className="pl-10"/>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="email" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-10"/>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="password" type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required className="pl-10"/>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">{t('login.phoneLabel')}</Label>
                        <div className="relative flex-grow">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                            id="phone"
                            type="tel"
                            placeholder={t('login.phonePlaceholder')}
                            required
                            className="pl-10"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            disabled={loading}
                            />
                        </div>
                    </div>
                </>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="otp">OTP</Label>
                <Input id="otp" type="text" placeholder={t('login.otpPlaceholder')} required value={otp} onChange={(e) => setOtp(e.target.value)} disabled={loading} />
              </div>
            )}
          </CardContent>
          <CardFooter className="flex-col gap-4 px-6 pb-6">
            <Button type="submit" className="w-full" disabled={loading}>
               {loading ? <LoaderCircle className="animate-spin" /> : (step === 1 ? 'Create Account & Verify' : 'Verify & Finish')}
            </Button>
            {step === 1 && (
                <p className="text-sm text-center text-muted-foreground">
                    Already have an account?{' '}
                    <Button variant="link" className="p-0 h-auto" onClick={() => router.push('/login')}>
                        Login
                    </Button>
                </p>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
