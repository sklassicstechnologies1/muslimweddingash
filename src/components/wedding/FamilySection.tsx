import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

export function FamilySection() {
  const { families } = weddingData;

  return (
    <section className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Our Families" subtitle="With love and blessings" />

        <div className="grid md:grid-cols-2 gap-8">
          {[families.groomFamily, families.brideFamily].map((family) => (
            <div
              key={family.title}
              className="text-center p-8 bg-card border border-gold/15"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-3">
                {family.title}
              </p>
              <h3 className="font-heading text-xl font-medium text-foreground">
                {family.father}
              </h3>
              <p className="text-gold italic font-heading">&</p>
              <h3 className="font-heading text-xl font-medium text-foreground">
                {family.mother}
              </h3>
              <p className="mt-4 text-muted-foreground text-sm">{family.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
