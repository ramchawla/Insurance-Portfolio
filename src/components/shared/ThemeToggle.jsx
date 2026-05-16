import { Icon } from '../../utils/icons';

export function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-btn" onClick={onToggle} aria-label="Toggle theme">
      {theme === 'light' ? <Icon.moon/> : <Icon.sun/>}
    </button>
  );
}
