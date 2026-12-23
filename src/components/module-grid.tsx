import { Package, Palette, Type, Users } from 'lucide-react';

const modules = [
  {
    name: 'Themes',
    status: 'Available',
    description: 'Add, apply, list and remove themes for Windows Terminal.',
    Icon: Palette,
  },
  {
    name: 'Packages',
    status: 'Planned',
    description: 'Install, run and remove tools from one place.',
    Icon: Package,
  },
  {
    name: 'Fonts',
    status: 'Planned',
    description: 'Manage the fonts you use in your terminal and editor.',
    Icon: Type,
  },
  {
    name: 'Community',
    status: 'Planned',
    description: 'Extend Lutma with modules built by other users.',
    Icon: Users,
  },
];

function ModuleGrid() {
  return (
    <section aria-labelledby="modules-title" className="mt-10 @4xl:mt-14">
      <h2 id="modules-title" className="mb-4 text-2xl font-semibold">
        Modules
      </h2>
      <ul className="m-0 grid list-none gap-4 p-0 @sm:grid-cols-2 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {modules.map(({ name, status, description, Icon }) => (
          <li
            key={name}
            className="min-w-0 rounded-md border border-border/60 bg-background-muted p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Icon aria-hidden="true" className="size-6 text-primary" />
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
