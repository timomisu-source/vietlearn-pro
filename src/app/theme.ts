import { useSettings } from './settings';

/** Keeps the page in step with the setting and with the device. */
export function watchTheme(): void {
  const device = matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    const { theme, motion } = useSettings.getState();
    const dark = theme === 'dark' || (theme === 'system' && device.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.motion = motion;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#17120F' : '#FAF4E6');
  };
  apply();
  device.addEventListener('change', apply);
  useSettings.subscribe(apply);
}
