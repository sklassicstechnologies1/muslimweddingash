import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

function ContactCard({
  label,
  name,
  phone,
  whatsapp,
}: {
  label: string;
  name: string;
  phone: string;
  whatsapp: string;
}) {
  return (
    <div className="text-center p-6 bg-card border border-gold/15">
      <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-2">{label}</p>
      <h3 className="font-heading text-lg font-medium text-foreground">{name}</h3>
      <p className="text-muted-foreground text-sm mt-1">{phone}</p>
      <div className="mt-4 flex justify-center gap-3">
        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="px-4 py-2 bg-maroon text-primary-foreground text-[11px] uppercase tracking-[0.2em] hover:bg-maroon-deep transition-colors"
        >
          📞 Call
        </a>
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-maroon text-primary-foreground text-[11px] uppercase tracking-[0.2em] hover:bg-maroon-deep transition-colors"
        >
          💬 WhatsApp
        </a>
      </div>
    </div>
  );
}

export function ContactSection() {
  const { contact } = weddingData;

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Contact" subtitle="Reach out if you have any questions" />

        <div className="grid md:grid-cols-2 gap-8">
          <ContactCard
            label="Groom's Side"
            name={contact.groom.name}
            phone={contact.groom.phone}
            whatsapp={contact.groom.whatsapp}
          />
          <ContactCard
            label="Bride's Side"
            name={contact.bride.name}
            phone={contact.bride.phone}
            whatsapp={contact.bride.whatsapp}
          />
        </div>
      </div>
    </section>
  );
}
