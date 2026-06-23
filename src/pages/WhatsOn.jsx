import PageBanner from '../components/PageBanner';
import { eventMonths } from '../data/events';

function WhatsOn() {
  return (
    <>
      <PageBanner
        label="What's on at Pac Tav"
        title="What's On"
        subtitle="Live music, DJ nights, Sunday sessions and seasonal events at Pacific Tavern."
      />

      <section className="py-12 md:py-20 bg-pacific-sand">
        <div className="page-container max-w-4xl space-y-12">
          {eventMonths.map((block) => (
            <div key={block.id}>
              <div className="flex items-baseline gap-4 mb-6 border-b border-pacific-teal/20 pb-4">
                <h2 className="font-display text-3xl font-semibold text-pacific-ocean">{block.month}</h2>
                <span className="text-sm uppercase tracking-widest text-pacific-teal">{block.title}</span>
              </div>
              <div className="space-y-4">
                {block.events.map((event) => (
                  <div
                    key={`${block.id}-${event.title}`}
                    className="bg-white p-6 shadow-sm border-l-4 border-pacific-fire flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div>
                      <h3 className="font-display text-xl font-semibold text-pacific-ocean">{event.title}</h3>
                      <p className="text-sm text-pacific-ink/60 mt-1">{event.date}</p>
                    </div>
                    <span className="text-sm font-medium text-pacific-fire shrink-0">{event.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default WhatsOn;
