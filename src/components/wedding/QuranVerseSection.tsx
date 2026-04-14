import { weddingData } from "@/data/wedding-data";
import mosqueSilhouette from "@/assets/mosque-silhouette.jpg";

export function QuranVerseSection() {
  const { quranVerse } = weddingData;

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={mosqueSilhouette}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 bg-maroon-deep/85" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center px-4">
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-light to-transparent mx-auto mb-8" />

        <p className="font-arabic text-2xl md:text-3xl text-gold-light leading-loose mb-6">
          {quranVerse.arabic}
        </p>

        <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed font-heading italic">
          "{quranVerse.translation}"
        </p>

        <p className="mt-6 text-gold-light/80 text-[10px] tracking-[0.3em] uppercase">
          — {quranVerse.reference}
        </p>

        <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-light to-transparent mx-auto mt-8" />
      </div>
    </section>
  );
}
