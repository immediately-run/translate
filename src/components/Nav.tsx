import ThemeSwitch from './ThemeSwitch';

function Nav() {
  return (
    <nav className="top">
      <a className="logo" href="#app">
        <span className="mark" aria-hidden="true" />
        translate
      </a>
      <div className="cta">
        <ThemeSwitch />
      </div>
    </nav>
  );
}

export default Nav;
