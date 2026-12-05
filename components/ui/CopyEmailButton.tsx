'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

type CopyEmailButtonProps = {
  email: string;
  className?: string;
};

/**
 * Copies the contact email to the clipboard and confirms it inline.
 * Falls back to a graceful no-op if the Clipboard API is unavailable
 * (for example over plain http, where the detail is still shown below).
 */
export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [email]);

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-live="polite"
      className={cn(
        'inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-line-bright bg-surface/40 px-6 font-medium text-primary transition-all duration-300 ease-expo hover:border-accent hover:text-accent-hover hover:shadow-glow-sm',
        className,
      )}
    >
      {copied ? (
        <Check size={16} aria-hidden="true" className="text-success" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )}
      {copied ? 'Email copied' : 'Copy email'}
    </button>
  );
}
