function PageBanner({ title, subtitle, label }) {
  return (
    <section className="relative bg-ocean-gradient pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,#FF6B4A_0%,transparent_50%)]" />
      <div className="relative page-container text-center text-white">
        {label && (
          <p className="section-label text-pacific-coral mb-3">{label}</p>
        )}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold">{title}</h1>
        {subtitle && (
          <p className="text-white/75 max-w-2xl mx-auto mt-4 text-lg">{subtitle}</p>
        )}
        <div className="divider-dot mt-6 max-w-xs mx-auto">
          <span className="text-pacific-coral text-lg">•</span>
        </div>
      </div>
    </section>
  );
}

export default PageBanner;
