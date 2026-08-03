interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumb?: { label: string; href?: string }[];
}

export default function PageHeader({ title, subtitle, backgroundImage, breadcrumb }: PageHeaderProps) {
  return (
    <section
      className="relative bg-ink-950 text-white overflow-hidden"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      <div className="absolute inset-0 bg-ink-950/80" />
      <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-ink-400 mb-3" aria-label="Breadcrumb">
            {breadcrumb.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink-600">/</span>}
                {item.href ? (
                  <a href={item.href} className="hover:text-gold-400 transition-colors">{item.label}</a>
                ) : (
                  <span className="text-ink-300">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white animate-fade-up">{title}</h1>
        {subtitle && <p className="mt-2 text-base sm:text-lg text-ink-300 max-w-2xl animate-fade-up">{subtitle}</p>}
      </div>
    </section>
  );
}
