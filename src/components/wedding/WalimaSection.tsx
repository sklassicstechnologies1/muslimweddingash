import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

export function WalimaSection() {
  const { walima } = weddingData;

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-3xl mx-auto">
        <SectionTitle title="Walima Reception" subtitle="A feast of celebration and gratitude" />

        <div className="bg-card p-8 md:p-12 rounded-sm border border-gold/15 shadow-sm text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-1">Date & Time</p>
              <p className="text-foreground font-heading font-medium">{walima.date}</p>
              <p className="text-muted-foreground text-sm">{walima.time}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-1">Venue</p>
              <p className="text-foreground font-heading font-medium">{walima.venue}</p>
              <p className="text-muted-foreground text-sm">{walima.address}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
