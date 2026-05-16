import { Icon } from '../utils/icons';
import { ThemeToggle } from './shared/ThemeToggle';
import { AGENT_FIRST, BRAND_SHORT } from '../utils/data';

export function Nav({ theme, onToggleTheme }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="brand" href="#"><span className="mark">{AGENT_FIRST[0]}</span> {BRAND_SHORT} <span style={{fontStyle:'italic', color:'var(--ink-3)'}}>insurance</span></a>
        <div className="nav-links">
          <a>Products</a>
          <a>Why me</a>
          <a>How it works</a>
          <a>About</a>
        </div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme}/>
          <a className="btn btn-primary" href="#cta">Schedule a call <Icon.arrow/></a>
        </div>
      </div>
    </nav>
  );
}
