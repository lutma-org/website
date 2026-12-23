import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/docs')({
  component: function Docs() {
    return (
      <div className="max-w-3xl space-y-4">
        <h2>Themes</h2>
        <p>
          Add, apply and remove colour schemes for Windows Terminal. Theme commands currently work
          on Windows only.
        </p>
        <div role="note" className="rounded-md border-l-4 border-warn bg-warn-muted p-4">
          <strong className="text-warn">Early stage:</strong> back up your Windows Terminal settings
          before you apply or remove a theme.
        </div>

        <h3 className="pt-4">Theme registry</h3>
        <p>
          The list of available themes is part of Lutma itself. This website does not host it.
          Colour schemes are downloaded from the theme’s GitHub repository when you add them.
        </p>
        <p>
          The registry currently lives in <code>ports.toml</code> and contains Catppuccin Latte,
          Frappé, Macchiato and Mocha. It is being moved to JSON.
        </p>

        <h3 className="pt-4">Add a theme</h3>
        <p>
          Run the command without arguments to choose a theme, its variants and the application from
          a menu.
        </p>
        <pre>
          <code>lutma theme add</code>
        </pre>
        <p>You can also name the theme directly.</p>
        <pre>
          <code>lutma theme add catppuccin:mocha --app wt</code>
        </pre>

        <h3 className="pt-4">Apply a theme</h3>
        <p>
          Sets an installed theme as the default colour scheme for your Windows Terminal profiles.
        </p>
        <pre>
          <code>lutma theme apply catppuccin:mocha --app wt</code>
        </pre>

        <h3 className="pt-4">List and remove themes</h3>
        <pre>
          <code>{`lutma theme list
lutma theme list --installed
lutma theme remove catppuccin:mocha --app wt`}</code>
        </pre>
        <p>
          If you remove the theme that is set as the default, Windows Terminal switches back to
          Campbell.
        </p>

        <p>
          The examples use <code>lutma</code>. When running from source, replace it with{' '}
          <code>pixi run cargo run -p lutma-cli --</code>.
        </p>

        <h2 className="pt-6">Packages</h2>
        <p>Coming soon.</p>

        <h2 className="pt-6">Fonts</h2>
        <p>Coming soon.</p>

        <h2 className="pt-6">Community</h2>
        <p>Coming soon.</p>
      </div>
    );
  },
});
