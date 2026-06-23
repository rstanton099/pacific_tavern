import PageBanner from '../components/PageBanner';
import { venueInfo } from '../data/venue';

function Visit() {
  const mapQuery = encodeURIComponent(`${venueInfo.address}, ${venueInfo.city}`);

  return (
    <>
      <PageBanner
        label="Find Us"
        title="Visit Pacific Tavern"
        subtitle="100 Redriff Road, Rotherhithe — between Canada Water and Surrey Quays."
      />

      <section className="py-12 md:py-20 bg-pacific-sand">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 md:p-10 shadow-md">
              <h2 className="section-heading mb-6">Location</h2>
              <address className="not-italic text-pacific-ink/80 space-y-2 mb-8">
                <p className="font-semibold text-pacific-ocean text-lg">{venueInfo.name}</p>
                <p>{venueInfo.address}</p>
                <p>{venueInfo.area}, {venueInfo.city}</p>
              </address>

              <h3 className="font-display text-xl font-semibold text-pacific-ocean mb-4">Opening Hours</h3>
              <ul className="space-y-3 text-sm text-pacific-ink/80 mb-8">
                {Object.values(venueInfo.hours).map((row) => (
                  <li key={row.days} className="flex justify-between gap-4 border-b border-pacific-mist pb-2">
                    <span className="font-medium">{row.days}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-display text-xl font-semibold text-pacific-ocean mb-4">Getting Here</h3>
              <ul className="space-y-3 text-sm text-pacific-ink/80">
                {venueInfo.transport.map((t) => (
                  <li key={t.name}>
                    <span className="font-semibold text-pacific-ocean">{t.name}</span>
                    <span className="text-pacific-ink/60"> — {t.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-pacific-ocean text-white p-8 md:p-10">
                <h2 className="font-display text-2xl font-semibold text-pacific-coral mb-4">Contact</h2>
                <p className="text-white/80 text-sm mb-6">
                  For bookings, private hire, or general enquiries, get in touch and we&apos;ll get back to you.
                </p>
                <a
                  href={`mailto:${venueInfo.email}?subject=Pacific Tavern enquiry`}
                  className="btn-primary bg-pacific-fire hover:bg-pacific-coral"
                >
                  Email Us
                </a>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="font-display text-xl font-semibold text-pacific-ocean mb-2">Open in Maps</h3>
                <p className="text-sm text-pacific-ink/70">
                  Get directions to {venueInfo.address}, {venueInfo.city}
                </p>
                <span className="inline-block mt-4 text-sm font-semibold uppercase tracking-wide text-pacific-fire">
                  View on Google Maps →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Visit;
