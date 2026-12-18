import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: function About() {
    return <h2>Hello from about</h2>;
  },
});
