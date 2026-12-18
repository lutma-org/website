import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/docs')({
  component: function Docs() {
    return <h2>Hello from docs</h2>;
  },
});
