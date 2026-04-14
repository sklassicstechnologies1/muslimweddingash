import { weddingData } from "@/data/wedding-data";
import islamicPatternBg from "@/assets/islamic-pattern-bg.jpg";

export function HeroSection() {
  const { couple, nikah, invitation } = weddingData;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={islamicPatternBg}
          alt=""
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-maroon-deep/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Decorative Frame */}
        <div className="border border-gold/20 p-6 md:p-12">
          <div className="border border-gold/30 p-8 md:p-16">
            {/* Corner Flourishes */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-gold/60" />
              <div className="absolute -top-4 -right-4 w-16 h-16 border-t border-r border-gold/60" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b border-l border-gold/60" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b border-r border-gold/60" />

              {/* Bismillah */}
              <p className="font-arabic text-3xl md:text-4xl text-gold-light mb-2 animate-fade-in-up">
                {invitation.bismillah}
              </p>
              <p className="text-sm md:text-base text-primary-foreground/60 mb-10 animate-fade-in-up animate-delay-200">
                {invitation.bismillahTranslation}
              </p>

              {/* Divider */}
              <div className="h-px w-16 bg-gold mx-auto mb-8 animate-fade-in-up animate-delay-200" />

              <p className="text-xs uppercase tracking-[0.4em] text-gold-muted mb-8 animate-fade-in-up animate-delay-200">
                Nikah Ceremony Invitation
              </p>

              {/* Names */}
              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-light text-primary-foreground animate-fade-in-up animate-delay-400">
                {couple.groom.name}
                <span className="block text-gold text-3xl md:text-4xl my-4 font-light italic">&</span>
                {couple.bride.name}
              </h1>

              {/* Date */}
              <div className="mt-10 animate-fade-in-up animate-delay-600">
                <div className="h-px w-48 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
                <p className="text-lg md:text-xl text-primary-foreground/80 font-heading tracking-wide">
                  {nikah.displayDate}
                </p>
              </div>

              {/* CTA */}
              <a
                href="#invitation"
                className="group inline-block mt-10 px-10 py-4 border border-gold/50 text-gold-light hover:border-gold-light transition-all duration-500 text-xs uppercase tracking-[0.4em] animate-fade-in-up animate-delay-600"
              >
                View Invitation
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
