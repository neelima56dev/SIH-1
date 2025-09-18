
'use client';

import { Bot, ThumbsDown, ThumbsUp, User, Volume2 } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLanguage } from '@/hooks/use-language';

export type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
  image?: string;
};

export function ChatMessage({ message }: { message: Message }) {
  const { toast } = useToast();
  const { language, t } = useLanguage();

  const handleFeedback = (feedback: 'positive' | 'negative') => {
    toast({
      title: t('chat.feedbackSubmitted'),
      description: t('chat.feedbackThanks').replace('{feedback}', feedback),
    });
  };

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window && message.content) {
      const utterance = new SpeechSynthesisUtterance(message.content);
      const voices = window.speechSynthesis.getVoices();
      const selectedVoice = voices.find(voice => voice.lang === language);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      window.speechSynthesis.cancel(); // Cancel any previous speech
      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        title: 'Unsupported Feature',
        description: t('chat.unsupportedTTS'),
        variant: 'destructive',
      });
    }
  };

  const imagePlaceholder = message.image
    ? PlaceHolderImages.find((p) => p.id === message.image)
    : undefined;

  const isAi = message.role === 'ai';

  return (
    <div className={cn('flex w-full items-start gap-4', !isAi && 'justify-end')}>
      {isAi && (
        <Avatar className="shadow-sm">
          <AvatarFallback>
            <Bot />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'flex flex-col gap-1 max-w-[85%]',
          isAi ? 'items-start' : 'items-end'
        )}
      >
        <Card
          className={cn(
            'rounded-2xl shadow-sm',
            isAi ? 'bg-card' : 'bg-primary text-primary-foreground'
          )}
        >
          <CardContent className="p-4">
            <p className="whitespace-pre-wrap">{message.content}</p>
            {imagePlaceholder && (
              <div className="mt-4 rounded-lg overflow-hidden border">
                <Image
                  src={imagePlaceholder.imageUrl}
                  alt={imagePlaceholder.description}
                  width={400}
                  height={300}
                  data-ai-hint={imagePlaceholder.imageHint}
                  className="object-cover"
                />
              </div>
            )}
          </CardContent>
        </Card>
        {isAi && (
          <div className="flex items-center gap-1">
            <Button
              onClick={handleTextToSpeech}
              variant="ghost"
              size="icon"
              aria-label="Read aloud"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => handleFeedback('positive')}
              variant="ghost"
              size="icon"
              aria-label="Good response"
            >
              <ThumbsUp className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => handleFeedback('negative')}
              variant="ghost"
              size="icon"
              aria-label="Bad response"
            >
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      {!isAi && (
        <Avatar className="shadow-sm">
          <AvatarFallback>
            <User />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
