import { BookOpen, Compass, Dumbbell, GraduationCap, House, MessagesSquare, Puzzle, Settings } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Logo } from '@/design/Logo';
import { Button, Notice } from '@/design/ui';
import { useProgress } from './progress';

const DESTINATIONS = [
  { to: '/', label: 'Home', icon: House },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/practice', label: 'Practice', icon: Dumbbell },
  { to: '/talk', label: 'Talk', icon: MessagesSquare },
  { to: '/read', label: 'Read', icon: BookOpen },
  { to: '/play', label: 'Play', icon: Puzzle },
  { to: '/explore', label: 'Explore', icon: Compass },
] as const;

export function Shell() {
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  const durable = useProgress((s) => s.durable);
  const imported = useProgress((s) => s.importedFromOldApp);
  const dismiss = useProgress((s) => s.dismissImportNotice);

  // Screen reader and keyboard users start at the new page, not at the link they pressed.
  useEffect(() => {
    if (previous.current !== pathname) main.current?.focus({ preventScroll: true });
    previous.current = pathname;
  }, [pathname]);

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[13.5rem_1fr]">
      <a href="#main" className="sr-only z-50 rounded-lg bg-card px-4 py-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <header className="flex items-center justify-between px-5 pt-4 md:hidden">
        <Link to="/" aria-label="VietLearn Pro, home" className="inline-flex min-h-11 items-center"><Logo /></Link>
        <Link to="/settings" aria-label="Settings" className="grid size-12 place-items-center rounded-xl text-muted">
          <Settings aria-hidden="true" size={22} />
        </Link>
      </header>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:border-r md:border-t-0 md:px-4 md:py-7"
      >
        <Link to="/" aria-label="VietLearn Pro, home" className="mb-9 hidden px-2 md:block"><Logo /></Link>
        <ul className="grid grid-cols-7 md:grid-cols-1 md:gap-1">
          {DESTINATIONS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                viewTransition
                end={to === '/'}
                className={({ isActive }) =>
                  `flex min-h-16 flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold sm:text-xs md:min-h-12 md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-3 md:text-base ${
                    isActive ? 'text-lacquer md:bg-paper' : 'text-muted hover:text-ink'
                  }`
                }
              >
                <Icon aria-hidden="true" size={22} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `mt-auto hidden min-h-12 items-center gap-3 rounded-xl px-3 font-semibold md:flex ${isActive ? 'bg-paper text-lacquer' : 'text-muted hover:text-ink'}`
          }
        >
          <Settings aria-hidden="true" size={22} /> Settings
        </NavLink>
      </nav>
      <main id="main" ref={main} tabIndex={-1} className="mx-auto w-full max-w-5xl px-5 pb-28 pt-6 md:px-10 md:pb-16 md:pt-10">
        {!durable && (
          <Notice>This browser isn’t letting the app save. Anything you do now will be lost when you close the page.</Notice>
        )}
        {imported && (
          <Notice action={<Button variant="quiet" onClick={dismiss}>Got it</Button>}>
            Your progress from the old app came with you.
          </Notice>
        )}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
