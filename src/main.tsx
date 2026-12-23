import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { registerSW } from 'virtual:pwa-register';
import { AppErrorBoundary } from './app/errors';
import { useProgress } from './app/progress';
import { createRouter } from './app/router';
import { watchTheme } from './app/theme';
import './design/index.css';

registerSW();
watchTheme();
void useProgress.getState().open();

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <AppErrorBoundary>
      <RouterProvider router={createRouter()} />
    </AppErrorBoundary>
  </StrictMode>,
);
