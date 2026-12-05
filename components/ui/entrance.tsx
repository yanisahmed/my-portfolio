import { cn } from '@/lib/utils';

/**
 * Server-rendered entrance animations built on pure CSS keyframes.
 *
 * Because they are CSS-only they need no JavaScript, render identically on
 * the server and client (no hydration mismatch), and are fully neutralised
 * by the global `prefers-reduced-motion` block. This is why the hero can
 * animate without any client component.
 */

export function HeadlineReveal({
  text,
  className,
  wordClassName,
  delay = 0.05,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const words = text.split(' ');

  return (
    <span className={cn('inline-block', className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <span
            className={cn('inline-block animate-headline-reveal', wordClassName)}
            style={{ animationDelay: `${delay + index * 0.06}s` }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </span>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={cn('animate-fade-up', className)}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
