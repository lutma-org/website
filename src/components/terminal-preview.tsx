import { useState } from 'react';

const examples = [
  {
    command: 'add',
    selection: 'Variants of Catppuccin',
    result: 'Successfully added catppuccin-macchiato',
  },
  {
    command: 'apply',
    selection: 'Variant of Catppuccin',
    result: 'Successfully applied catppuccin-macchiato',
  },
  {
    command: 'remove',
    selection: 'Variants of Catppuccin',
    result: 'Successfully removed catppuccin-macchiato',
  },
] as const;

function TerminalPreview() {
  const [example, setExample] = useState<(typeof examples)[number]>(examples[0]);

  return (
    <figure className="min-w-0 overflow-hidden rounded-md border border-border bg-background-muted">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 bg-surface-muted p-3">
        <span className="font-mono text-sm font-semibold">CLI preview</span>
        <fieldset className="flex min-w-0 flex-wrap gap-1">
          <legend className="sr-only">Preview a theme command</legend>
          {examples.map(item => (
            <button
              key={item.command}
              type="button"
              aria-pressed={item.command === example.command}
              onClick={() => setExample(item)}
              className="cursor-pointer rounded-sm px-2 py-1 font-mono text-sm text-foreground hover:bg-primary-muted focus-visible:outline-2 focus-visible:outline-accent aria-pressed:bg-primary aria-pressed:text-on-primary aria-pressed:hover:bg-primary"
            >
              {item.command}
            </button>
          ))}
        </fieldset>
      </figcaption>

      <pre
        aria-live="polite"
        aria-atomic="true"
        className="m-0 p-4 font-mono text-sm leading-7 whitespace-pre-wrap wrap-anywhere @sm:p-5"
      >
        <code className="inline bg-transparent p-0 text-inherit [font-size:inherit] [line-height:inherit]">
          <span aria-hidden="true" className="text-primary">
            ❯{' '}
          </span>
          <span className="font-semibold text-foreground-bright">
            lutma theme {example.command}
          </span>
          {'\n\n'}Theme: <span className="text-accent">Catppuccin</span>
          {'\n'}
          {example.selection}: <span className="text-accent">Macchiato</span>
          {'\n'}Application: <span className="text-accent">Windows Terminal (wt)</span>
          {'\n\n'}
          <span className="text-success">{example.result}</span>
        </code>
      </pre>
    </figure>
  );
}

export default TerminalPreview;
