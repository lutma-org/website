import NavBar from './components/navbar.tsx';

function App() {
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
        <p>Hello guys</p>
      </main>
    </div>
  );
}

export default App;
