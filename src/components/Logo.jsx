function Logo({ variant = 'dark', size = 'nav' }) {
  const isLight = variant === 'light';
  const primary = isLight ? 'text-white' : 'text-pacific-ocean';
  const accent = isLight ? 'text-pacific-coral' : 'text-pacific-fire';
  const sizeClasses = size === 'nav' ? 'text-xl md:text-2xl' : 'text-3xl md:text-4xl';

  return (
    <div className={`flex flex-col items-start leading-none ${sizeClasses}`}>
      <span className={`font-display font-bold tracking-[0.15em] uppercase ${primary}`}>
        Pacific
      </span>
      <span className={`font-sans text-[0.55em] font-semibold tracking-[0.35em] uppercase ${accent}`}>
        Tavern
      </span>
    </div>
  );
}

export default Logo;
