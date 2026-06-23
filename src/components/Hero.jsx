import { Link } from 'react-router-dom';
import { venueInfo, pillars, newsBanner } from '../data/venue';
import { menuSections } from '../data/menus';

function Hero() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&h=1080&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pacific-deep/90 via-pacific-ocean/75 to-pacific-deep/95" />

        <div className="relative z-10 page-container text-center text-white py-32">
          <p className="section-label text-pacific-coral mb-4 animate-fade-in">Welcome</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight mb-3 animate-fade-in-up">
            {venueInfo.name}
          </h1>
          <p className="font-display text-xl md:text-2xl text-pacific-coral tracking-[0.2em] uppercase mb-10 animate-fade-in-up">
            {venueInfo.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Link to="/menus" className="btn-outline-light min-w-[12rem]">View Menus</Link>
            <Link to="/whats-on" className="btn-outline-light min-w-[12rem]">What&apos;s On</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-pacific-fire text-white">
        <div className="page-container text-center">
          <p className="section-label text-white/80 mb-2">News</p>
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">{newsBanner.title}</h2>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/90">
            {newsBanner.items.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-pacific-sand">
        <div className="page-container">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Pacific Tavern</p>
            <h2 className="section-heading">Fire • Land • Sea</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="bg-white p-8 shadow-md border-t-4 border-pacific-fire">
                <p className="section-label mb-1">{pillar.subtitle}</p>
                <h3 className="font-display text-3xl font-semibold text-pacific-ocean mb-3">{pillar.title}</h3>
                <p className="text-pacific-ink/70 text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="page-container">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Pacific Tavern Menus</p>
            <h2 className="section-heading">Food, drinks &amp; more</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuSections.slice(0, 3).map((menu) => (
              <div key={menu.id} className="border border-pacific-mist p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-display text-xl font-semibold text-pacific-ocean mb-2">{menu.title}</h3>
                <p className="text-sm text-pacific-ink/70 mb-4 line-clamp-3">{menu.description}</p>
                <Link to="/menus" className="text-sm font-semibold uppercase tracking-wide text-pacific-fire hover:text-pacific-coral">
                  View menus →
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/menus" className="btn-primary">All Menus</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-ocean-gradient text-white text-center">
        <div className="page-container">
          <p className="section-label text-pacific-coral mb-2">What&apos;s on at Pac Tav</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">Live music, roasts &amp; good times</h2>
          <Link to="/whats-on" className="btn-outline-light">See what&apos;s on</Link>
        </div>
      </section>
    </>
  );
}

export default Hero;
