import { Link } from '@tanstack/react-router';

import type { FileRoutesByTo } from '../routeTree.gen.ts';

type Page =
  | { label: string; href: keyof FileRoutesByTo; external?: false }
  | { label: string; href: string; external: true };

type NavBarProps = {
  pages: Page[];
};

const linkClass = 'block rounded-md p-2 hover:bg-surface-bright';

function NavBar({ pages }: NavBarProps) {
  return (
    <nav className="flex min-h-[65svh] flex-col gap-6 self-center rounded-md border border-border bg-surface p-4">
      <h1 className="text-center font-brand text-4xl text-primary">Lutma</h1>

      <ul className="flex flex-col gap-2">
        {pages.map(page => (
          <li key={page.href}>
            {page.external ? (
              <a href={page.href} className={linkClass}>
                {page.label}
              </a>
            ) : (
              <Link
                to={page.href}
                className={linkClass}
                activeOptions={{ exact: true, includeSearch: false }}
                activeProps={{ className: 'bg-surface-bright text-info' }}
              >
                {page.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
