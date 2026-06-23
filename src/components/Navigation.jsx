import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Logo from './Logo';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menus', label: 'Menus' },
  { to: '/whats-on', label: "What's On" },
  { to: '/visit', label: 'Visit' },
];

function Navigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navBg = scrolled || !isHome
    ? 'bg-pacific-sand/95 backdrop-blur-sm shadow-md border-b border-pacific-teal/20'
    : 'bg-transparent';

  const linkBase = scrolled || !isHome
    ? 'text-pacific-ink/80 hover:text-pacific-fire'
    : 'text-white/90 hover:text-pacific-coral';

  const linkActive = scrolled || !isHome
    ? 'text-pacific-fire font-semibold'
    : 'text-pacific-coral font-semibold';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="page-container">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="shrink-0" aria-label="Pacific Tavern — Home">
            <Logo variant={scrolled || !isHome ? 'dark' : 'light'} size="nav" />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                  location.pathname === link.to ? linkActive : linkBase
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/menus" className="ml-3 btn-primary text-xs py-2.5 px-5">
              Book a Table
            </Link>
          </div>

          <button
            type="button"
            className={`md:hidden p-2 ${scrolled || !isHome ? 'text-pacific-ocean' : 'text-white'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-pacific-sand border-t border-pacific-teal/20 shadow-lg">
          <div className="page-container py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-4 py-3 font-medium ${
                  location.pathname === link.to
                    ? 'text-pacific-fire bg-pacific-fire/5'
                    : 'text-pacific-ink hover:bg-pacific-mist'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/menus" className="block mx-4 mt-3 btn-primary text-center">
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;
