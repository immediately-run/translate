import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

function ThemeSwitch() {
  const { theme, toggle } = useTheme();
  const isLight = theme === 'light';
  const Icon = isLight ? Moon : Sun;

  return (
    <button
      className="themeswitch"
      type="button"
      aria-label="Toggle color theme"
      onClick={toggle}
    >
      <Icon aria-hidden="true" size={16} strokeWidth={2} />
      <span>{isLight ? 'Dark' : 'Light'}</span>
    </button>
  );
}

export default ThemeSwitch;
