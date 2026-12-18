import { createRootRoute, Outlet } from '@tanstack/react-router';

import NavBar from '../components/navbar.tsx';

export const Route = createRootRoute({
  component: function RootLayout() {
    return (
      <div className="grid min-h-screen grid-cols-[12rem_minmax(0,1fr)] gap-4 bg-background p-4 text-foreground">
        <NavBar
          pages={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Installation', href: '/installation' },
            { label: 'About', href: '/about' },
          ]}
        />

        <main className="min-w-0 p-4">
          <Outlet />
        </main>
      </div>
    );
  },
  notFoundComponent: () => <h2>404 — Page not found</h2>,
});
