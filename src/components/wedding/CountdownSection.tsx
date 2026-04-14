import { useState, useEffect } from "react";
import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

function getTimeLeft(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-card border border-gold/20 flex items-center justify-center shadow-sm">
        <span className="text-3xl md:text-4xl font-heading font-light text-foreground">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
    </div>
  );
}

export function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft(weddingData.nikah.date));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeLeft(weddingData.nikah.date));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-3xl mx-auto">
        <SectionTitle title="Counting the Days" subtitle="Until the blessed day arrives" />

        <div className="flex justify-center gap-4 md:gap-6">
          <CountdownUnit value={time.days} label="Days" />
          <CountdownUnit value={time.hours} label="Hours" />
          <CountdownUnit value={time.minutes} label="Minutes" />
          <CountdownUnit value={time.seconds} label="Seconds" />
        </div>
      </div>
    </section>
  );
}
