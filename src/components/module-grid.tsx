const modules = [
  {
    name: 'Themes',
    status: 'Available',
    description: 'Add, apply, list and remove themes for Windows Terminal.',
    icon: 'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.5-3.3A2.2 2.2 0 0 1 16 14h1a4 4 0 0 0 4-4c0-4-4-7-9-7ZM8 10h.1M12 7.5h.1M16 9h.1M7.5 14h.1',
  },
  {
    name: 'Packages',
    status: 'Planned',
    description: 'Install, run and remove tools from one place.',
    icon: 'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  },
  {
    name: 'Fonts',
    status: 'Planned',
    description: 'Manage the fonts you use in your terminal and editor.',
    icon: 'M3 19 9 4l6 15M5 14h8M21 19v-8m0 4a3.5 4 0 1 1-7 0 3.5 4 0 1 1 7 0',
  },
  {
    name: 'Community',
    status: 'Planned',
    description: 'Extend Lutma with modules built by other users.',
    icon: 'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM16 4a3.5 3.5 0 0 1 0 7m2 4a5 5 0 0 1 4 5v1',
  },
];

function ModuleGrid() {
  return (
    <section aria-labelledby="modules-title" className="mt-10 @4xl:mt-14">
      <h2 id="modules-title" className="mb-4 text-2xl font-semibold">
        Modules
      </h2>
      <ul className="m-0 grid list-none gap-4 p-0 @sm:grid-cols-2 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {modules.map(({ name, status, description, icon }) => (
          <li
            key={name}
            className="min-w-0 rounded-md border border-border/60 bg-background-muted p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 text-primary"
              >
                <path d={icon} />
              </svg>
              <span
                className={
                  status === 'Available'
                    ? 'text-sm font-semibold text-success'
                    : 'text-sm text-info'
                }
              >
                {status}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-foreground-bright">{name}</h3>
            <p className="mt-1 text-base leading-relaxed text-foreground-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ModuleGrid;
