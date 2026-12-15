function App() {
  return (
    <div className="grid min-h-screen grid-cols-[min(40%,12rem)_minmax(0,1fr)] grid-rows-[auto_1fr] bg-background text-foreground wrap-anywhere">
      <header className="col-start-2 row-start-1 -ml-3 flex min-h-32 flex-col justify-center gap-1 rounded-bl-3xl border border-border bg-surface p-4 text-center">
        <h1 className="m-0 leading-tight text-primary">Lutma</h1>
        <p className="text-balance">The future of management is here</p>
      </header>

      <aside className="col-start-1 row-start-2 -mt-3 space-y-3 rounded-tr-3xl border border-border bg-surface p-4">
        <p>Docs</p>
        <p>Installation</p>
        <p>About</p>
      </aside>

      <main className="col-start-2 row-start-2 p-4" />
    </div>
  );
}

export default App;
