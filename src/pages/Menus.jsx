import PageBanner from '../components/PageBanner';
import { menuSections } from '../data/menus';

function Menus() {
  return (
    <>
      <PageBanner
        label="Pacific Tavern Menus"
        title="Menus"
        subtitle="Pacific inspired cooking, letting flavours sing. Download our full menus below."
      />

      <section className="py-12 md:py-20 bg-pacific-sand">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {menuSections.map((menu) => (
              <article key={menu.id} className="bg-white p-8 md:p-10 shadow-md flex flex-col">
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-pacific-ocean mb-3">
                  {menu.title}
                </h2>
                <p className="text-pacific-ink/70 leading-relaxed mb-8 flex-1">{menu.description}</p>
                <a
                  href={menu.downloadUrl}
                  className="btn-primary w-full sm:w-auto text-center"
                  onClick={(e) => {
                    if (menu.downloadUrl === '#') {
                      e.preventDefault();
                      alert('Menu PDF can be linked here when available.');
                    }
                  }}
                >
                  {menu.downloadLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Menus;
