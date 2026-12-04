import { NavLink } from 'react-router-dom';
export default function Navbar({theme, setTheme}) {
  return <header className="sidebar">
    <NavLink to="/" className="brand">✳ atmos<span>.</span></NavLink>
    <div className="nav-caption">WORKSPACE</div>
    <nav aria-label="Main navigation"><NavLink to="/" end>◉ Dashboard</NavLink><NavLink to="/about">ⓘ About</NavLink><NavLink to="/contact">✉ Contact</NavLink></nav>
    <div className="theme-area"><span className="nav-caption">PREFERENCES</span><button className="theme-button" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☾ Dark mode' : '☀ Light mode'}</button></div>
  </header>;
}
