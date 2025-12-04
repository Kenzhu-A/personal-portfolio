import ThemeToggle from "../ui/ThemeToggle";

const LABELS = {
  home: "Home",
  about: "About",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  contact: "Contact",
};

function Navbar({ sections, activeSection, theme, onThemeChange }) {
  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems = (
    <>
      {sections.map((id) => (
        <li key={id}>
          <button
            onClick={() => handleNavClick(id)}
            className={`rounded-btn ${
              activeSection === id ? "btn btn-ghost btn-sm font-semibold" : "btn btn-ghost btn-sm"
            }`}
          >
            {LABELS[id] ?? id}
          </button>
        </li>
      ))}
    </>
  );

  return (
    <div className="navbar bg-base-100/80 backdrop-blur sticky top-0 z-50 border-b border-base-300">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
          >
            {navItems}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl font-bold tracking-tight">
          {"My Personal Portfolio"}
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">{navItems}</ul>
      </div>

      <div className="navbar-end gap-2">
        <ThemeToggle theme={theme} onChange={onThemeChange} />
      </div>
    </div>
  );
}

export default Navbar;
