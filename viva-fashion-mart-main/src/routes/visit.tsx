import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Navigation, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit Us — Viva Fashion Mart" },
      { name: "description", content: "Find Viva Fashion Mart at 4305 State Ave, Kansas City, KS. Hours, directions, phone and live map." },
      { property: "og:title", content: "Visit Viva Fashion Mart" },
      { property: "og:description", content: "4305 State Ave, Kansas City, KS · Open daily from 10 AM." },
    ],
  }),
  component: Visit,
});

const hours = [
  ["Monday", "10:00 AM – 8:00 PM"],
  ["Tuesday", "10:00 AM – 8:00 PM"],
  ["Wednesday", "10:00 AM – 8:00 PM"],
  ["Thursday", "10:00 AM – 8:00 PM"],
  ["Friday", "10:00 AM – 9:00 PM"],
  ["Saturday", "10:00 AM – 9:00 PM"],
  ["Sunday", "11:00 AM – 7:00 PM"],
];

function Visit() {
  return (
    <>
      <section className="bg-secondary/60 py-20 md:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Come See Us</span>
          <h1 className="font-display text-5xl md:text-7xl font-bold mt-4 leading-[0.95]">
            Visit the <span className="italic text-primary">Mart</span>.
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-muted-foreground">
            Easy to find, easy to park, and stuffed with surprises on every aisle.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28 grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="font-display text-3xl">Store Information</h2>

            <div className="mt-7 space-y-5">
              <Info icon={MapPin} label="Address" lines={["4305 State Ave", "Kansas City, KS 66102", "Midway Shopping Center"]} />
              <Info icon={Phone} label="Phone" lines={["(913) 287-8008"]} href="tel:+19132878008" />
              <Info icon={Mail} label="Email" lines={["hello@vivafashionmart.com"]} href="mailto:hello@vivafashionmart.com" />
              <Info icon={Navigation} label="Plus Code" lines={["4879+QX Kansas City, KS"]} />
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=4305+State+Ave,+Kansas+City,+KS+66102"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 transition w-full justify-center"
            >
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </div>

          <div className="mt-6 rounded-3xl border border-border bg-card p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-accent" />
              <h2 className="font-display text-2xl">Opening Hours</h2>
            </div>
            <ul className="mt-5 divide-y divide-border">
              {hours.map(([d, h]) => (
                <li key={d} className="flex justify-between py-2.5 text-sm">
                  <span className="font-medium">{d}</span>
                  <span className="text-muted-foreground">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-3">
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-elegant h-full min-h-[480px]">
            <iframe
              title="Viva Fashion Mart on Google Maps"
              src="https://www.google.com/maps?q=4305+State+Ave,+Kansas+City,+KS+66102&output=embed"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-14 text-center shadow-elegant">
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            See you on the <span className="text-gradient-gold italic">racks</span>.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-primary-foreground/80">
            Whether it's your first visit or your fiftieth, we promise a fresh
            find every time.
          </p>
        </div>
      </section>
    </>
  );
}

function Info({
  icon: Icon,
  label,
  lines,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  lines: string[];
  href?: string;
}) {
  const body = (
    <div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      {lines.map((l) => (
        <div key={l} className="text-sm font-medium mt-0.5">{l}</div>
      ))}
    </div>
  );
  return (
    <div className="flex items-start gap-4">
      <div className="h-10 w-10 rounded-xl bg-secondary grid place-items-center shrink-0">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      {href ? <a href={href} className="hover:text-primary transition">{body}</a> : body}
    </div>
  );
}
