export function IslamicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`islamic-divider ${className}`}>
      <div className="islamic-star" />
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-12">
      <span className="block text-[10px] tracking-[0.3em] uppercase text-gold-muted mb-4">
        ✦
      </span>
      <h2 className="text-3xl md:text-4xl font-heading font-medium text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted-foreground text-sm max-w-lg mx-auto italic">
          {subtitle}
        </p>
      )}
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
    </div>
  );
}
