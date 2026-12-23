import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/development')({
  component: function Development() {
    return (
      <div className="max-w-3xl space-y-4">
        <h2>Developing Lutma</h2>
        <p>
          Lutma is under active development, so for now you run it from source. You need Git,{' '}
          <a className="underline" href="https://pixi.sh">
            Pixi
          </a>{' '}
          on Windows the MSVC toolchain. Pixi installs the required Rust version.
        </p>

        <h3>Windows</h3>
        <p>
          Install Visual Studio Build Tools with the “Desktop development with C++” workload. It
          provides the MSVC compiler and linker, which Pixi does not install.
        </p>

        <h3>Linux</h3>
        <p>Pixi installs GCC as a dependency of Rust.</p>

        <h3>Set up the workspace</h3>
        <pre>
          <code>{`git clone https://github.com/lutma-org/lutma.git
cd lutma
pixi install --locked`}</code>
        </pre>

        <h3>Check your changes</h3>
        <p>
          Run these before you commit. <code>pixi task list</code> shows all available tasks.
        </p>
        <pre>
          <code>{`pixi run fmt
pixi run lint
pixi run cargo test --workspace`}</code>
        </pre>

        <h2>Testing Lutma</h2>
        <div role="note" className="rounded-md border-l-4 border-warn bg-warn-muted p-4">
          <strong className="text-warn">Warning:</strong> Lutma is not feature-complete. Theme
          commands such as <code>add</code>, <code>apply</code> and <code>remove</code> exist, but
          they are not fully reliable yet. Use them with caution and back up your app settings
          first.
        </div>
        <h3>Command line</h3>
        <pre>
          <code>pixi run cargo run -p lutma-cli -- --help</code>
        </pre>

        <h3>Graphical interface</h3>
        <pre>
          <code>pixi run cargo run -p lutma-gui</code>
        </pre>
      </div>
    );
  },
});
