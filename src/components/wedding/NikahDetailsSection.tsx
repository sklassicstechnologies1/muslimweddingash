import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

function DetailCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center text-center p-6 bg-card rounded-sm border border-gold/10">
      <span className="text-2xl mb-3">{icon}</span>
      <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-1">{label}</p>
      <p className="text-foreground font-heading font-medium">{value}</p>
    </div>
  );
}

export function NikahDetailsSection() {
  const { nikah } = weddingData;

  return (
    <section id="nikah" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Nikah Ceremony" subtitle="The sacred union before Allah" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <DetailCard icon="📅" label="Date" value={nikah.displayDate} />
          <DetailCard icon="🕐" label="Time" value={nikah.time} />
          <DetailCard icon="🕌" label="Venue" value={nikah.venue} />
          <DetailCard icon="📍" label="Address" value={nikah.address} />
        </div>
      </div>
    </section>
  );
}
