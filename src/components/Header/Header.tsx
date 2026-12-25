import logo from "../../assets/images/logo.svg";

import "./header.css";

const NAV_MENU = [
  {
    url: "#",
    name: "Home",
  },
  {
    url: "#",
    name: "New",
  },
  {
    url: "#",
    name: "Popular",
  },
  {
    url: "#",
    name: "Trending",
  },
  {
    url: "#",
    name: "Categories",
  },
];

type HeaderProps = {
  isMenuOpen: boolean;
  handleToggleMenu: React.MouseEventHandler<HTMLButtonElement>;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  navRef: React.RefObject<HTMLElement | null>;
};

const Header = ({
  isMenuOpen,
  handleToggleMenu,
  buttonRef,
  navRef,
}: HeaderProps) => {
  return (
    <header className="header">
      <a href="#" className="header__logo" inert={isMenuOpen}>
        <img src={logo} alt="" />
      </a>

      <button
        className="header__menu-btn"
        ref={buttonRef}
        onClick={handleToggleMenu}
        aria-label="Open navigation menu"
        aria-expanded={isMenuOpen}
        aria-controls="primary-nav"
      >
        <svg
          width="40"
          height="17"
          xmlns="http://www.w3.org/2000/svg"
          className="header__menu-icon header__menu-icon--open"
        >
          <g fill="#00001A" fillRule="evenodd">
            <path d="M0 0h40v3H0zM0 7h40v3H0zM0 14h40v3H0z" />
            <path d="M0 0h40v3H0z" />
          </g>
        </svg>

        <svg
          width="32"
          height="31"
          xmlns="http://www.w3.org/2000/svg"
          className="header__menu-icon header__menu-icon--close"
        >
          <g fill="#00001A" fillRule="evenodd">
            <path d="m2.919.297 28.284 28.284-2.122 2.122L.797 2.419z" />
            <path d="M.797 28.581 29.081.297l2.122 2.122L2.919 30.703z" />
          </g>
        </svg>
      </button>

      <nav id="primary-nav" className="nav" ref={navRef}>
        <ul className="nav__list">
          {NAV_MENU.map((item) => (
            <li className="nav__item" key={item.name}>
              <a href={item.url} className="nav__link">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
