type Page = {
  label: string;
  href: string;
};

type NavBarProps = {
  pages: Page[];
};

function NavBar({ pages }: NavBarProps) {
  return (
    <nav className="flex min-h-[65svh] flex-col gap-6 self-center rounded-md border border-border bg-surface p-4">
      <h1 className="text-center font-brand text-4xl text-primary">Lutma</h1>

      <ul className="flex flex-col gap-2">
        {pages.map(page => (
          <li key={page.href}>
            <a href={page.href} className="block rounded-md p-2 hover:bg-surface-bright">
              {page.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
