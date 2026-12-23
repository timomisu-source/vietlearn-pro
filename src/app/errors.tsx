import { Component, type ReactNode } from 'react';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import { Button, ButtonLink } from '@/design/ui';

/** Shown inside one area, so the rest of the app keeps working. */
export function AreaError() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <section role="alert" className="max-w-xl py-10">
      <title>Something went wrong · VietLearn Pro</title>
      <h1 className="text-3xl">This page didn’t load</h1>
      <p className="mt-3 text-muted">Your saved progress is safe. Reload to try again. If you just went offline, this page may not be downloaded yet.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={() => location.reload()}>Reload</Button>
        <ButtonLink variant="quiet" to="/">Go home</ButtonLink>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="max-w-xl py-10">
      <title>Page not found · VietLearn Pro</title>
      <h1 className="text-3xl">There’s nothing at this address</h1>
      <p className="mt-3 text-muted">The link may be old, or mistyped.</p>
      <ButtonLink to="/" className="mt-6">Go home</ButtonLink>
    </section>
  );
}

/** Last resort: uses no router and no store, because either may be what failed. */
export class AppErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="mx-auto max-w-xl px-5 py-16" role="alert">
        <h1 className="text-3xl">VietLearn Pro stopped working</h1>
        <p className="mt-3 text-muted">Your saved progress is safe. Reloading usually fixes this.</p>
        <Button className="mt-6" onClick={() => location.reload()}>Reload</Button>
      </main>
    );
  }
}
