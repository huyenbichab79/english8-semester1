import { useState } from "react";
import { BrandMark, Icon } from "./HomeIcons";

const navItems = [
  { id: "home-top", label: "Home", icon: "home" },
  { id: "progress-overview", label: "My Progress", icon: "progress" },
  { id: "learning-library", label: "Library", icon: "library" },
  { id: "achievement-summary", label: "Achievements", icon: "trophy" },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function TopNavigation({ onSignOut }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const handleNavigation = (id) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="home-top-navigation" id="home-top">
      <div className="home-top-navigation__inner">
        <button type="button" className="home-brand" onClick={() => handleNavigation("home-top")} aria-label="Go to Home">
          <BrandMark className="home-brand__mark" />
          <span className="home-brand__text">
            <strong>English 8</strong>
            <span><i /> Global Success <i /> Semester I</span>
          </span>
        </button>

        <nav className="home-desktop-nav" aria-label="Main navigation">
          {navItems.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={`home-nav-link ${index === 0 ? "is-active" : ""}`}
              onClick={() => handleNavigation(item.id)}
            >
              <Icon name={item.icon} size={21} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="home-nav-actions">
          <button type="button" className="home-icon-button" aria-label="Notifications" title="Notifications">
            <Icon name="bell" size={21} />
            <span className="home-notification-dot" />
          </button>
          <div className="home-language-wrap">
            <button
              type="button"
              className="home-language-button"
              onClick={() => setLanguageOpen((open) => !open)}
              aria-expanded={languageOpen}
            >
              <span>EN</span>
              <Icon name="chevronDown" size={16} />
            </button>
            {languageOpen && (
              <div className="home-language-menu">
                <button type="button" className="is-selected">English <span>✓</span></button>
                <button type="button" disabled>Tiếng Việt <small>Coming soon</small></button>
                <div className="home-language-menu__divider" />
                <button type="button" className="home-signout-menu" onClick={onSignOut}>
                  <Icon name="logout" size={17} /> Sign out
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            className="home-mobile-menu-button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <Icon name={mobileOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="home-mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <button type="button" key={item.id} className={index === 0 ? "is-active" : ""} onClick={() => handleNavigation(item.id)}>
              <Icon name={item.icon} size={20} />
              {item.label}
            </button>
          ))}
          <button type="button" className="home-mobile-signout" onClick={onSignOut}>
            <Icon name="logout" size={20} /> Sign out
          </button>
        </nav>
      )}
    </header>
  );
}
