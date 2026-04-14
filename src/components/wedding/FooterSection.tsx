import { weddingData } from "@/data/wedding-data";

export function FooterSection() {
  const { footer, couple } = weddingData;

  return (
    <footer className="py-16 bg-maroon-deep text-center px-4">
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-light/40 to-transparent mx-auto mb-8" />

      <p className="font-heading text-2xl md:text-3xl text-primary-foreground font-medium italic">
        {couple.groom.name} & {couple.bride.name}
      </p>

      <p className="mt-4 text-primary-foreground/70 text-sm max-w-md mx-auto">
        {footer.message}
      </p>
      <p className="mt-2 text-primary-foreground/50 text-xs">
        {footer.subMessage}
      </p>

      <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-light/40 to-transparent mx-auto mt-8" />
    </footer>
  );
}
