import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

const iconMap: Record<string, string> = {
  door: "🚪",
  heart: "💍",
  star: "🤲",
  utensils: "🍽️",
  moon: "🌙",
};

export function ScheduleSection() {
  return (
    <section id="schedule" className="section-padding bg-background">
      <div className="max-w-2xl mx-auto">
        <SectionTitle title="Event Schedule" subtitle="A blessed day, planned with care" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gold/30" />

          <div className="space-y-8">
            {weddingData.schedule.map((item, i) => (
              <div key={i} className="flex items-start gap-6 relative">
                <div className="relative z-10 w-12 h-12 rounded-full bg-card border-2 border-gold/30 flex items-center justify-center text-lg shrink-0">
                  {iconMap[item.icon] || "✦"}
                </div>
                <div className="pt-2">
                  <p className="text-sm text-gold-dark font-medium">{item.time}</p>
                  <p className="text-foreground font-heading font-medium text-lg">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
