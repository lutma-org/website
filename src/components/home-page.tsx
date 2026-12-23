import { Link } from '@tanstack/react-router';

import ModuleGrid from './module-grid.tsx';
import TerminalPreview from './terminal-preview.tsx';

function HomePage() {
  return (
    <div className="@container mx-auto w-full min-w-0 max-w-6xl py-6 text-left text-foreground wrap-anywhere">
      <section className="grid items-center gap-7 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @4xl:gap-10 @4xl:py-8">
        <div className="min-w-0">
          <h2 className="m-0 text-[clamp(1.9rem,5cqi,3.4rem)] leading-[1.1] font-bold tracking-tight text-balance wrap-anywhere">
            Manage your environment,
            <span className="block font-brand leading-[1.6] font-normal tracking-normal text-primary">
              your way.
            </span>
          </h2>
          <p className="mt-4 max-w-prose text-pretty text-foreground-muted">
            Lutma is a modular environment manager. Use its first module to pick a colour scheme for
            Windows Terminal and switch between installed themes offline.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link
              to="/development"
              className="rounded-md bg-primary px-4 py-2 font-semibold text-on-primary hover:bg-primary-bright"
            >
              Build from source
            </Link>
            <Link
              to="/docs"
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              Read the docs <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <TerminalPreview />
      </section>

      <ModuleGrid />
    </div>
  );
}

export default HomePage;
