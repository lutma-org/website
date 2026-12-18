export function PagePending() {
  return <output className="text-info">Loading…</output>;
}

export function PageError() {
  return (
    <p role="alert" className="text-error">
      Unable to load this page.
    </p>
  );
}
