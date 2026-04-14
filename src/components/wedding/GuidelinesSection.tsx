import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

export function GuidelinesSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="max-w-2xl mx-auto">
        <SectionTitle title="Important Notes" subtitle="Please keep in mind" />

        <div className="space-y-4">
          {weddingData.guidelines.map((note, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 bg-card border border-gold/10"
            >
              <span className="text-gold text-lg mt-0.5">✦</span>
              <p className="text-foreground/80 text-sm leading-relaxed">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
