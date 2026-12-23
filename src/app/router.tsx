import { createBrowserRouter, createMemoryRouter, redirect, type RouteObject } from 'react-router';
import { AreaError, NotFound } from './errors';
import { useSettings } from './settings';
import { Shell } from './Shell';

const Loading = () => <p role="status" className="p-6 text-muted">Loading…</p>;

const requireOnboarding = () => (useSettings.getState().onboarded ? null : redirect('/welcome'));

export const routes: RouteObject[] = [
  {
    path: '/welcome',
    ErrorBoundary: AreaError,
    HydrateFallback: Loading,
    lazy: async () => ({ Component: (await import('@/features/welcome/Welcome')).Welcome }),
  },
  {
    Component: Shell,
    ErrorBoundary: AreaError,
    HydrateFallback: Loading,
    children: [
      {
        ErrorBoundary: AreaError,
        children: [
          { index: true, loader: requireOnboarding, lazy: async () => ({ Component: (await import('@/features/home/Home')).Home }) },
          { path: 'learn', lazy: async () => ({ Component: (await import('@/features/learn/Learn')).Learn }) },
          { path: 'learn/tones', lazy: async () => ({ Component: (await import('@/features/learn/ToneExplorer')).ToneExplorer }) },
          { path: 'learn/phrases', lazy: async () => ({ Component: (await import('@/features/learn/Phrases')).Phrases }) },
          { path: 'learn/:id', lazy: async () => ({ Component: (await import('@/features/learn/LessonPage')).LessonPage }) },
          { path: 'test/:id', lazy: async () => ({ Component: (await import('@/features/learn/TestPage')).TestPage }) },
          { path: 'talk', lazy: async () => ({ Component: (await import('@/features/talk/Talk')).Talk }) },
          { path: 'play', lazy: async () => ({ Component: (await import('@/features/play/Play')).Play }) },
          { path: 'play/tone-sniper', lazy: async () => ({ Component: (await import('@/features/play/ToneSniper')).ToneSniper }) },
          { path: 'explore', lazy: async () => ({ Component: (await import('@/features/explore/Explore')).Explore }) },
          { path: 'explore/:id', lazy: async () => ({ Component: (await import('@/features/explore/StoryPage')).StoryPage }) },
          { path: 'settings', lazy: async () => ({ Component: (await import('@/features/me/SettingsPage')).SettingsPage }) },
          { path: 'practice', lazy: async () => ({ Component: (await import('@/features/practice/Practice')).Practice }) },
          { path: 'practice/review', lazy: async () => ({ Component: (await import('@/features/practice/Review')).Review }) },
          { path: 'practice/quiz', lazy: async () => ({ Component: (await import('@/features/practice/QuizBuilder')).QuizBuilder }) },
          { path: 'practice/mistakes', lazy: async () => ({ Component: (await import('@/features/practice/Mistakes')).Mistakes }) },
          { path: 'practice/speak', lazy: async () => ({ Component: (await import('@/features/practice/SpeakTest')).SpeakTest }) },
          { path: 'read', lazy: async () => ({ Component: (await import('@/features/read/Read')).Read }) },
          { path: 'read/:id', lazy: async () => ({ Component: (await import('@/features/read/Reading')).ReadingPage }) },
          { path: 'listen/:id', lazy: async () => ({ Component: (await import('@/features/read/Episode')).EpisodePage }) },
          { path: 'talk/:id', lazy: async () => ({ Component: (await import('@/features/talk/Conversation')).ConversationPage }) },
          { path: 'badges', lazy: async () => ({ Component: (await import('@/features/me/Badges')).Badges }) },
          { path: 'play/:id', lazy: async () => ({ Component: (await import('@/features/play/GamePage')).GamePage }) },
          { path: '*', Component: NotFound },
        ],
      },
    ],
  },
];

/** `npm run build:artifact` makes a copy for a sandboxed frame, where the app can't own the address bar. */
export const createRouter = () => (import.meta.env.MODE === 'artifact' ? createMemoryRouter(routes) : createBrowserRouter(routes));
