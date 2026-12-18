import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/installation')({
  component: function Installation() {
    return <h2>Hello from install</h2>;
  },
});
