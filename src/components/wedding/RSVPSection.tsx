import { useState } from "react";
import { weddingData } from "@/data/wedding-data";
import { SectionTitle } from "./IslamicDivider";

export function RSVPSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "1",
    attending: "yes",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("RSVP submitted:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="rsvp" className="section-padding bg-cream">
        <div className="max-w-md mx-auto text-center">
          <div className="text-5xl mb-4">🤲</div>
          <h3 className="font-heading text-2xl font-medium text-foreground">
            JazakAllah Khair!
          </h3>
          <p className="mt-2 text-muted-foreground text-sm">
            Your response has been received. We look forward to your blessed presence.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="section-padding bg-cream">
      <div className="max-w-lg mx-auto">
        <SectionTitle
          title="RSVP"
          subtitle={`Kindly respond by ${weddingData.rsvp.deadline}`}
        />

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-muted mb-2">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 bg-card border border-gold/20 text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-muted mb-2">Phone Number</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 bg-card border border-gold/20 text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
              placeholder="+971 50 000 0000"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-muted mb-2">
                Number of Guests
              </label>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-gold/20 text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-muted mb-2">
                Will Attend?
              </label>
              <select
                value={form.attending}
                onChange={(e) => setForm({ ...form, attending: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-gold/20 text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
              >
                <option value="yes">Yes, In Shaa Allah</option>
                <option value="no">Unable to attend</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-muted mb-2">
              Message (Optional)
            </label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-card border border-gold/20 text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none"
              placeholder="Your duas and wishes..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-maroon text-primary-foreground font-medium hover:bg-maroon-deep transition-colors text-[11px] uppercase tracking-[0.3em]"
          >
            Send RSVP
          </button>
        </form>
      </div>
    </section>
  );
}
