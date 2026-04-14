import { weddingData } from "@/data/wedding-data";
import archDivider from "@/assets/islamic-arch-divider.png";

export function InvitationSection() {
  const { invitation, couple } = weddingData;

  return (
    <section id="invitation" className="section-padding bg-background">
      <div className="max-w-2xl mx-auto text-center">
        <img
          src={archDivider}
          alt=""
          className="w-32 md:w-40 mx-auto mb-8 opacity-60"
          loading="lazy"
          width={800}
          height={512}
        />

        <p className="font-arabic text-2xl text-gold mb-6">
          {invitation.bismillah}
        </p>

        <div className="h-px w-16 bg-gold/40 mx-auto mb-8" />

        <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-heading italic">
          {invitation.message}
        </p>

        <div className="mt-10 space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted mb-4">
            The union of
          </p>
          <p className="font-heading text-2xl md:text-3xl text-foreground font-medium">
            {couple.groom.fullName}
          </p>
          <p className="text-gold text-lg italic font-heading">&</p>
          <p className="font-heading text-2xl md:text-3xl text-foreground font-medium">
            {couple.bride.fullName}
          </p>
        </div>

        <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-10" />
      </div>
    </section>
  );
}
