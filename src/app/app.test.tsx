import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { MemoryRepository } from '@/services/repository';
import { AppErrorBoundary } from './errors';
import { award, useProgress } from './progress';
import { routes } from './router';
import { useSettings } from './settings';

const show = (path: string) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);

beforeEach(async () => {
  useSettings.setState(useSettings.getInitialState());
  await useProgress.getState().open(new MemoryRepository());
});

it('takes a new learner from the welcome page to the tones', async () => {
  const user = userEvent.setup();
  show('/');
  await user.click(await screen.findByRole('button', { name: 'Get started' }));
  await user.click(screen.getByRole('radio', { name: /family/i }));
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  await user.click(screen.getByRole('radio', { name: /northern/i }));
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  await user.click(screen.getByRole('button', { name: 'Start learning' }));
  expect(await screen.findByRole('heading', { name: 'One syllable, six words' })).toBeInTheDocument();
  expect(useSettings.getState()).toMatchObject({ onboarded: true, dialect: 'north', reason: 'family', startLevel: 'A0' });
});

it('starts a new learner with no invented progress', async () => {
  useSettings.setState({ onboarded: true });
  show('/');
  expect(await screen.findByText('0 XP')).toBeInTheDocument();
  expect(screen.getByText('Your streak starts with your first round')).toBeInTheDocument();
});

it('offers every way to learn from the homepage', async () => {
  useSettings.setState({ onboarded: true });
  show('/');
  const menu = await screen.findByRole('navigation', { name: 'Ways to learn' });
  expect(within(menu).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/learn/tones', '/learn/phrases', '/play', '/explore', '/learn', '/talk']);
});

it('stops the background movement and remembers it', async () => {
  const user = userEvent.setup();
  useSettings.setState({ onboarded: true });
  show('/');
  await user.click(await screen.findByRole('button', { name: 'Stop the background movement' }));
  expect(useSettings.getState().motion).toBe('calm');
  expect(screen.getByRole('button', { name: 'Start the background movement' })).toBeInTheDocument();
});

it('explains a story answer and saves the story once', async () => {
  const user = userEvent.setup();
  show('/explore/drum');
  await user.click(await screen.findByRole('button', { name: /cooking pots/ }));
  expect(screen.getByText('Not this time.')).toBeInTheDocument();
  expect(screen.getByText(/The makers left no writing/)).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Finish' }));
  await waitFor(() => expect(useProgress.getState().activities).toMatchObject([{ kind: 'culture', refId: 'story:drum', xp: 10 }]));
});

it('keeps the best result of the day instead of adding up repeats', async () => {
  await award('game', 'sniper:south:1', 9);
  await award('game', 'sniper:south:1', 15);
  await award('game', 'sniper:south:1', 3);
  expect(useProgress.getState().activities.map((a) => a.xp)).toEqual([15]);
});

it('changes the tone description with the accent', async () => {
  const user = userEvent.setup();
  show('/learn/tones');
  expect(await screen.findAllByText(/same shape for both hỏi and ngã/)).toHaveLength(2);
  await user.click(screen.getByRole('radio', { name: /northern/i }));
  expect(screen.queryByText(/same shape for both/)).not.toBeInTheDocument();
});

it('asks before erasing, and does nothing on cancel', async () => {
  const user = userEvent.setup();
  await useProgress.getState().record({ id: 'a', kind: 'lesson', refId: 'x', xp: 20, day: '2026-12-23', at: 0 });
  show('/settings');
  await user.click(await screen.findByRole('button', { name: 'Erase progress' }));
  await user.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(useProgress.getState().activities).toHaveLength(1);
  await user.click(screen.getByRole('button', { name: 'Erase progress' }));
  const [, confirm] = screen.getAllByRole('button', { name: 'Erase progress' });
  if (confirm) await user.click(confirm);
  expect(await screen.findByText('Progress erased.')).toBeInTheDocument();
  expect(useProgress.getState().activities).toHaveLength(0);
});

it('refuses a file that is not a progress file', async () => {
  const user = userEvent.setup();
  show('/settings');
  await user.upload(await screen.findByLabelText('Progress file'), new File(['{}'], 'x.json', { type: 'application/json' }));
  expect(await screen.findByText(/Nothing was changed/)).toBeInTheDocument();
});

it('shows a page for unknown addresses', async () => {
  show('/nowhere');
  expect(await screen.findByRole('heading', { name: /nothing at this address/i })).toBeInTheDocument();
});

it('survives a crash with a way out', () => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  const Broken = () => { throw new Error('boom'); };
  render(<AppErrorBoundary><Broken /></AppErrorBoundary>);
  expect(screen.getByRole('button', { name: 'Reload' })).toBeInTheDocument();
  vi.restoreAllMocks();
});

it('repairs damaged settings', async () => {
  localStorage.setItem('vlp-settings', JSON.stringify({ state: { dialect: 'klingon', theme: 'dark', dailyMinutes: 7 }, version: 1 }));
  await useSettings.persist.rehydrate();
  expect(useSettings.getState()).toMatchObject({ dialect: 'south', theme: 'dark', dailyMinutes: 5 });
});
