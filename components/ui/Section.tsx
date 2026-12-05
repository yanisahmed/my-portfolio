import { cn } from '@/lib/utils';

type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Section marker number, e.g. "02". */
  index: string;
  /** Section marker label, e.g. "About". */
  label: string;
  /** Optional heading rendered beside the marker. */
  heading?: React.ReactNode;
  lead?: React.ReactNode;
  /** Which side the marker column sits on. */
  align?: 'left' | 'right';
};

/**
 * A page section with the editorial marker treatment: a monospace
 * `§ index / label` in the left gutter, mirroring the light spine.
 */
export function Section({
  id,
  children,
  className,
  index,
  label,
  heading,
  lead,
  align = 'left',
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={heading ? `${id}-heading` : undefined}
      className={cn('section-pad relative', className)}
    >
      <div className="shell">
        <div className="shell-grid">
          <div
            className={cn(
              'col-content',
              align === 'right' && 'lg:col-start-2 lg:col-span-10',
            )}
          >
            <div className="mb-10 flex items-baseline gap-4 sm:mb-14">
              <span className="meta-label shrink-0 text-accent">§ {index}</span>
              <span className="meta-label shrink-0">{label}</span>
            </div>

            {heading ? (
              <div className="mb-8 max-w-4xl sm:mb-12">
                <h2 id={`${id}-heading`} className="text-h2">
                  {heading}
                </h2>
                {lead ? (
                  <div className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-secondary">
                    {lead}
                  </div>
                ) : null}
              </div>
            ) : null}

            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
