import { cn } from '@/lib/utils';
import type { MockupKind } from '@/content/projects';

/**
 * Code-drawn device mockups — abstract representations of the interface
 * shape (browser, phone, dashboard), not screenshots of a real product.
 * Purely decorative, so it is hidden from assistive technology.
 */
export function ProjectMockup({
  kind,
  className,
}: {
  kind: MockupKind;
  className?: string;
}) {
  if (kind === 'none') return null;

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg border border-line bg-raised',
        className,
      )}
      aria-hidden="true"
    >
      {kind === 'browser' ? <BrowserMock /> : null}
      {kind === 'phone' ? <PhoneMock /> : null}
      {kind === 'dashboard' ? <DashboardMock /> : null}
    </div>
  );
}

function BrowserMock() {
  return (
    <div className="h-full w-full">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line-bright" />
        <span className="h-2 w-2 rounded-full bg-line-bright" />
        <span className="h-2 w-2 rounded-full bg-line-bright" />
        <span className="ml-2 h-3 w-24 rounded-sm bg-line" />
      </div>
      <div className="grid grid-cols-[1.6fr_1fr] gap-3 p-3">
        <div className="space-y-2">
          <span className="block h-2.5 w-3/4 rounded-full bg-line-bright" />
          <span className="block h-2 w-full rounded-full bg-line" />
          <span className="block h-2 w-5/6 rounded-full bg-line" />
          <span className="mt-2 block h-6 w-24 rounded bg-accent/25" />
        </div>
        <div className="rounded border border-line bg-surface/60 p-2">
          <span className="block h-14 w-full rounded bg-gradient-to-br from-accent/20 to-accent-2/15" />
        </div>
      </div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="w-[112px] rounded-[18px] border border-line-bright bg-surface p-1.5">
        <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-line-bright" />
        <div className="space-y-1.5 rounded-[12px] bg-void p-2">
          <span className="block h-1.5 w-2/3 rounded-full bg-line-bright" />
          <span className="block h-8 w-full rounded bg-gradient-to-br from-accent/20 to-accent-2/15" />
          <span className="block h-1.5 w-full rounded-full bg-line" />
          <span className="block h-1.5 w-4/5 rounded-full bg-line" />
          <span className="block h-4 w-full rounded bg-accent/25" />
        </div>
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="grid h-full grid-cols-[52px_1fr]">
      <div className="space-y-2 border-r border-line bg-surface/60 p-2">
        <span className="block h-2 w-full rounded-full bg-line-bright" />
        <span className="block h-2 w-full rounded-full bg-line" />
        <span className="block h-2 w-full rounded-full bg-line" />
        <span className="block h-2 w-3/4 rounded-full bg-line" />
      </div>
      <div className="flex flex-col gap-2 p-3">
        <div className="grid grid-cols-3 gap-2">
          <span className="block h-6 rounded border border-line bg-surface/60" />
          <span className="block h-6 rounded border border-line bg-surface/60" />
          <span className="block h-6 rounded border border-line bg-surface/60" />
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded border border-line bg-surface/40 p-2">
          {[40, 65, 30, 80, 55, 90, 45].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t bg-gradient-to-t from-accent/30 to-accent/60"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
