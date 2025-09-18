
'use client';

import { ImageUp, Mic, Send, LoaderCircle, Square } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { forwardRef, type ComponentProps, useState, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/hooks/use-language';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="icon"
      aria-label="Send message"
      disabled={pending}
    >
      {pending ? <LoaderCircle className="animate-spin" /> : <Send />}
    </Button>
  );
}

const ChatInput = forwardRef<HTMLFormElement, ComponentProps<'form'>>(
  (props, ref) => {
    const { toast } = useToast();
    const { language, t } = useLanguage();
    const [isRecording, setIsRecording] = useState(false);
    const recognitionRef = useRef<any>(null);

    const handleVoiceInput = () => {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        toast({
          title: 'Unsupported Feature',
          description: t('chat.unsupportedVoice'),
          variant: 'destructive',
        });
        return;
      }

      if (isRecording) {
        recognitionRef.current?.stop();
        return;
      }
      
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        toast({
          title: 'Voice Error',
          description: t('chat.voiceError'),
          variant: 'destructive',
        });
        setIsRecording(false);
      };
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const form = (ref as React.RefObject<HTMLFormElement>)?.current;
        if (form) {
            const textarea = form.querySelector('textarea[name="query"]') as HTMLTextAreaElement;
            if(textarea) {
                textarea.value = transcript;
            }
        }
      };

      recognition.start();

    };

    return (
      <form {...props} ref={ref} className="relative">
        <Textarea
          name="query"
          placeholder={t('ask.chatPlaceholder')}
          className="pr-40 py-3 min-h-[52px] resize-none"
          rows={1}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              const form = e.currentTarget.form;
              if (form?.checkValidity()) {
                const submitButton = form.querySelector(
                  'button[type="submit"]'
                ) as HTMLButtonElement | null;
                submitButton?.click();
              }
            }
          }}
          required
        />
        <div className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t('chat.attachImageLabel')}
          >
            <ImageUp />
          </Button>
          <Button
            type="button"
            variant={isRecording ? 'destructive' : 'ghost'}
            size="icon"
            aria-label={isRecording ? t('chat.stopRecordingLabel') : t('chat.useVoiceLabel')}
            onClick={handleVoiceInput}
          >
            {isRecording ? <Square /> : <Mic />}
          </Button>
          <SubmitButton />
        </div>
      </form>
    );
  }
);

ChatInput.displayName = 'ChatInput';

export { ChatInput };
