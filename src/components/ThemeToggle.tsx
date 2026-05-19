import type { Theme } from '../hooks/useTheme';
import Icon from './Icon';
import { icons } from '../icons';

const NEXT_THEME: Record<Theme, Theme> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
};

const SWITCH_TO_PHRASE: Record<Theme, string> = {
  light: 'Switch to dark mode',
  dark: 'Switch to system theme',
  system: 'Switch to light mode',
};

function NextThemeIcon({ theme }: { theme: Theme }) {
  const next = NEXT_THEME[theme];
  if (next === 'light')
    return <Icon src={icons.lightMode} className="h-6 w-6 shrink-0 sm:h-5 sm:w-5" aria-hidden />;
  if (next === 'dark')
    return <Icon src={icons.darkMode} className="h-6 w-6 shrink-0 sm:h-5 sm:w-5" aria-hidden />;
  return <Icon src={icons.defaultMode} className="h-6 w-6 shrink-0 sm:h-5 sm:w-5" aria-hidden />;
}

export default function ThemeToggle({
  theme,
  setTheme,
}: {
  theme: Theme;
  setTheme: (t: Theme) => void;
}) {
  return (
    <button
      type="button"
      id="theme-toggle"
      onClick={() => setTheme(NEXT_THEME[theme])}
      aria-label={SWITCH_TO_PHRASE[theme]}
      title={SWITCH_TO_PHRASE[theme]}
      className="btn-nav-header inline-flex min-h-[44px] min-w-[44px] items-center gap-2 px-2 sm:min-w-0 sm:px-3"
    >
      <NextThemeIcon theme={theme} />
      <span className="hidden max-w-[10.5rem] truncate text-left text-xs font-semibold sm:inline">
        {SWITCH_TO_PHRASE[theme]}
      </span>
    </button>
  );
}
