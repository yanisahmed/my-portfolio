import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  external?: boolean;
  'aria-label'?: string;
};

const base =
  'group relative inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded font-medium transition-all duration-300 ease-expo whitespace-nowrap';

const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-hover shadow-glow-sm hover:shadow-glow',
  secondary:
    'border border-line-bright text-primary hover:border-accent hover:text-accent-hover hover:shadow-glow-sm bg-surface/40',
  ghost: 'text-secondary hover:text-primary hover:border-transparent',
} as const;

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className,
  external = false,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], className);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
