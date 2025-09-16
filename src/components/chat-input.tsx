'use client';

import { ImageUp, Mic, Send, LoaderCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { forwardRef, type ComponentProps } from 'react';
import { useFormStatus } from 'react-dom';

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
    return (
      <form
        {...props}
        ref={ref}
        className="relative"
      >
        <Textarea
          name="query"
          placeholder="Ask about your crops, pests, or soil..."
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
            aria-label="Attach image"
          >
            <ImageUp />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Use voice"
          >
            <Mic />
          </Button>
          <SubmitButton />
        </div>
      </form>
    );
  }
);

ChatInput.displayName = 'ChatInput';

export { ChatInput };
