import { createFileRoute } from "@tanstack/react-router";
import { Heart, Users, ShoppingBag, MapPin, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import collectionImg from "@/assets/collection.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Viva Fashion Mart" },
      { name: "description", content: "The story behind Viva Fashion Mart — a marketplace of independent vendors serving Kansas City with affordable fashion." },
      { property: "og:title", content: "About Viva Fashion Mart" },
      { property: "og:description", content: "A community of independent vendors under one vibrant roof in Kansas City, KS." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative overflow-hidden py-20 md:py-32 bg-secondary/50 border-b border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Who We Are</span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mt-4 leading-[0.95]">
              A marketplace <br /> of <span className="italic text-primary">style</span> & soul.
            </h1>
            <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">
              Viva Fashion Mart is a beloved Kansas City institution — a
              gathering of independent vendors selling clothing, shoes and
              accessories at prices that make smart shoppers smile.
            </p>
          </div>
          <Reveal delay={150}>
            <img src={heroImg} width={1600} height={1024} loading="lazy" alt="Inside the mart" className="rounded-3xl shadow-elegant w-full" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: ShoppingBag, t: "30+ Vendors", s: "Independent shops, each with their own flavor." },
          { icon: Users, t: "1,312 Reviews", s: "Loved by a generation of Kansas Citians." },
          { icon: Heart, t: "Family Owned", s: "Run by people who genuinely love fashion." },
          { icon: Star, t: "4.1 Stars", s: "Consistently rated as a top KC shopping spot." },
        ].map((f, i) => (
          <Reveal key={f.t} delay={i * 100}>
            <div className="h-full rounded-3xl border border-border bg-card p-7 shadow-soft hover-lift">
              <div className="h-12 w-12 rounded-2xl bg-gradient-gold grid place-items-center">
                <f.icon className="h-5 w-5 text-gold-foreground" />
              </div>
              <h3 className="font-display text-xl mt-5">{f.t}</h3>
              <p className="text-sm text-muted-foreground mt-2">{f.s}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="bg-primary text-primary-foreground py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-14 md:grid-cols-2 items-center">
          <Reveal>
            <img src={collectionImg} width={1200} height={900} loading="lazy" alt="Curated fashion" className="rounded-3xl shadow-elegant w-full" />
          </Reveal>
          <Reveal delay={150}>
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Our Philosophy</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 leading-tight">
              Affordable fashion <br /> for <span className="text-gradient-gold italic">everyone</span>.
            </h2>
            <p className="mt-6 text-primary-foreground/85 leading-relaxed">
              We believe great style shouldn't cost a fortune. By bringing
              together dozens of small vendors under one roof, we keep prices
              low and the variety incredible. Whether you're shopping for
              everyday basics or a head-turning outfit for Saturday night,
              there's something here for you.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-primary-foreground/80">
              <MapPin className="h-4 w-4 text-accent" />
              4305 State Ave · Midway Shopping Center · Kansas City, KS
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
