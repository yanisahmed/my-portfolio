import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-[var(--nav-h)]">
      <div className="shell">
        <div className="shell-grid">
          <div className="col-content max-w-xl">
            <p className="meta-label flex items-center gap-2 text-accent">
              <Compass size={14} aria-hidden="true" />
              404
            </p>
            <h1 className="mt-7 text-h2">This page does not exist.</h1>
            <p className="mt-5 text-base leading-relaxed text-secondary">
              The link may be broken, or the page may have moved. Head back to
              the homepage to find your way.
            </p>
            <div className="mt-9">
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center gap-2 rounded bg-accent px-7 font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
