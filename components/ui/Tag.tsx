import { cn } from '@/lib/utils';

/** Small monospace label used for section markers and technology tags. */
export function Tag({
  children,
  className,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors duration-200',
        active
          ? 'border-accent/50 bg-accent-dim text-accent-hover'
          : 'border-line text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
