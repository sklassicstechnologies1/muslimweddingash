import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

export function VenueSection() {
  const { nikah } = weddingData;

  return (
    <section id="venue" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Venue" subtitle="Where hearts unite in prayer" />

        <div className="bg-card border border-gold/15 overflow-hidden shadow-sm">
          <div className="aspect-video">
            <iframe
              src={nikah.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Venue location"
            />
          </div>
          <div className="p-6 md:p-8 text-center">
            <h3 className="font-heading text-xl font-medium text-foreground">{nikah.venue}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{nikah.address}</p>
            <a
              href={nikah.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 px-8 py-3 bg-maroon text-primary-foreground text-[11px] uppercase tracking-[0.2em] hover:bg-maroon-deep transition-colors"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
