import { createRootRoute, Outlet } from '@tanstack/react-router';

import NavBar from '../components/navbar.tsx';

export const Route = createRootRoute({
  component: function RootLayout() {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground md:grid md:grid-cols-[12rem_minmax(0,1fr)]">
        <NavBar
          pages={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Development', href: '/development' },
            { label: 'Installation', href: '/installation' },
            { label: 'About', href: '/about' },
          ]}
        />

        <main className="min-w-0 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    );
  },
  notFoundComponent: () => <h2>404 — Page not found</h2>,
});
