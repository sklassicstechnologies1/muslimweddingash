import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

export function CoupleSection() {
  const { couple } = weddingData;

  return (
    <section id="couple" className="section-padding bg-cream">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="The Couple" subtitle="United by faith and blessed by Allah" />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Groom */}
          <div className="text-center p-8 bg-card rounded-sm border border-gold/15 shadow-sm">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-maroon/10 flex items-center justify-center">
              <span className="text-3xl">🤵</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-2">The Groom</p>
            <h3 className="font-heading text-2xl font-medium text-foreground">
              {couple.groom.fullName}
            </h3>
            <div className="mt-4 text-sm text-muted-foreground space-y-1">
              <p>Son of {couple.groom.fatherName}</p>
              <p>& {couple.groom.motherName}</p>
            </div>
          </div>

          {/* Bride */}
          <div className="text-center p-8 bg-card rounded-sm border border-gold/15 shadow-sm">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-maroon/10 flex items-center justify-center">
              <span className="text-3xl">👰</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-2">The Bride</p>
            <h3 className="font-heading text-2xl font-medium text-foreground">
              {couple.bride.fullName}
            </h3>
            <div className="mt-4 text-sm text-muted-foreground space-y-1">
              <p>Daughter of {couple.bride.fatherName}</p>
              <p>& {couple.bride.motherName}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
