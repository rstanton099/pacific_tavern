import { Link } from 'react-router-dom';
import { venueInfo } from '../data/venue';
import Logo from './Logo';

function Footer() {
  return (
    <footer className="bg-pacific-deep text-white">
      <div className="page-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Logo variant="light" size="nav" />
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              {venueInfo.tagline}. Pacific-inspired pub & restaurant in Rotherhithe.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-pacific-coral mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/menus" className="hover:text-pacific-coral transition-colors">Menus</Link></li>
              <li><Link to="/whats-on" className="hover:text-pacific-coral transition-colors">What&apos;s On</Link></li>
              <li><Link to="/visit" className="hover:text-pacific-coral transition-colors">Visit Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-pacific-coral mb-4">Find Us</h4>
            <address className="not-italic text-sm text-white/70 space-y-2">
              <p>{venueInfo.address}</p>
              <p>{venueInfo.area}, {venueInfo.city}</p>
              <p>
                <a href={`mailto:${venueInfo.email}`} className="hover:text-pacific-coral transition-colors">
                  {venueInfo.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center text-xs text-white/40">
          <p>© {new Date().getFullYear()} {venueInfo.name}. Fire • Land • Sea.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
