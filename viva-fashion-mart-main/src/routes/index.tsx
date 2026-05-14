import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, MapPin, Clock, ShoppingBag, Sparkles, ArrowRight, Tag, Heart } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import collectionImg from "@/assets/collection.jpg";
import shoesImg from "@/assets/shoes.jpg";
import accessoriesImg from "@/assets/accessories.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Viva Fashion Mart — Kansas City's Favorite Fashion Marketplace" },
      { name: "description", content: "Bargain shopping at its best. Clothing, shoes & accessories from dozens of little shops under one roof in Kansas City, KS." },
      { property: "og:title", content: "Viva Fashion Mart — Kansas City" },
      { property: "og:description", content: "A vibrant fashion marketplace. 4305 State Ave, Kansas City, KS." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative -mt-16 md:-mt-20 min-h-[100svh] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Inside Viva Fashion Mart — racks of colorful clothing"
          className="absolute inset-0 h-full w-full object-cover scale-105"
          width={1600}
          height={1024}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-28 pb-16 md:pt-32 md:pb-20">
          <div className="max-w-3xl text-primary-foreground">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-4 py-1.5 text-xs font-medium animate-fade-in">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Kansas City · Since the day we opened
            </div>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] animate-fade-in-up">
              Where Fashion <br />
              Meets <span className="text-gradient-gold italic">Possibility</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-primary-foreground/85 animate-fade-in-up delay-200">
              Dozens of little shops under one vibrant roof — clothing, shoes,
              handbags and accessories at prices you won't believe.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 animate-fade-in-up delay-300">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-7 py-3.5 text-sm font-semibold hover:opacity-90 transition shadow-elegant"
              >
                Browse Collections <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/5 backdrop-blur px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition"
              >
                <MapPin className="h-4 w-4" /> Visit the Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip — own section, no overlap */}
      <section className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 -mt-10 md:-mt-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 rounded-2xl border border-border bg-card px-6 md:px-8 py-6 md:py-7 shadow-elegant">
          {[
            { v: "4.1★", l: "Google Rating" },
            { v: "1,312", l: "Happy Reviews" },
            { v: "30+", l: "Little Shops" },
            { v: "365", l: "Days of Style" },
          ].map((s) => (
            <div key={s.l} className="text-center md:text-left">
              <div className="font-display text-2xl md:text-3xl text-primary">{s.v}</div>
              <div className="text-[11px] md:text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-primary text-primary-foreground py-5 overflow-hidden border-y border-accent/30">
        <div className="flex gap-12 animate-marquee whitespace-nowrap font-display text-2xl md:text-3xl">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0">
              {["Clothing", "★", "Footwear", "★", "Accessories", "★", "Handbags", "★", "Jewelry", "★", "Bargain Prices", "★"].map((w, j) => (
                <span key={j} className={w === "★" ? "text-accent" : ""}>{w}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Shop the Mart</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 max-w-2xl">
                A whole marketplace, <span className="italic text-primary">one roof</span>.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              From everyday essentials to statement pieces — find it all on the
              racks and shelves of our family of vendors.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:gap-6 md:grid-cols-3">
          {[
            { img: collectionImg, title: "Apparel", desc: "Everyday to evening, all sizes & styles.", tag: "Reg Price" },
            { img: shoesImg, title: "Footwear", desc: "Sneakers, heels, boots — clearance favorites.", tag: "Clearance" },
            { img: accessoriesImg, title: "Accessories", desc: "Bags, jewelry, scarves and sunnies.", tag: "New In" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <article className="group relative overflow-hidden rounded-3xl bg-card shadow-soft hover-lift">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    loading="lazy"
                    width={900}
                    height={1100}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                </div>
                <div className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold">
                  <Tag className="h-3 w-3" /> {c.tag}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-primary-foreground">
                  <h3 className="font-display text-2xl md:text-3xl">{c.title}</h3>
                  <p className="text-sm text-primary-foreground/80 mt-1">{c.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="bg-secondary/60 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 md:gap-20 md:grid-cols-2 items-center">
          <Reveal>
            <div className="relative">
              <img
                src={collectionImg}
                alt="Curated fashion"
                loading="lazy"
                width={1200}
                height={900}
                className="rounded-3xl shadow-elegant w-full"
              />
              <div className="absolute -bottom-6 -right-6 hidden md:block bg-card rounded-2xl p-5 shadow-elegant border border-border max-w-[220px]">
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm mt-2 font-medium">"Low prices, easy access — bargain shopping at its best!"</p>
                <p className="text-xs text-muted-foreground mt-1">— Google reviewer</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 leading-tight">
              A KC institution for <span className="italic text-primary">everyday style</span>.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Viva Fashion Mart is more than a clothing store. It's a living
              marketplace inside the Midway Shopping Center — a place where
              independent vendors bring their best finds to neighbors who care
              about looking good without overpaying.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Walk the aisles, chat with the shop owners, and leave with a
              bag full of pieces that feel uniquely you.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: ShoppingBag, t: "In-store shopping", s: "Touch, try, take home." },
                { icon: Heart, t: "Family-run", s: "Local vendors, local love." },
              ].map((f) => (
                <div key={f.t} className="rounded-2xl bg-background p-5 border border-border">
                  <f.icon className="h-5 w-5 text-accent" />
                  <p className="font-semibold mt-3">{f.t}</p>
                  <p className="text-xs text-muted-foreground mt-1">{f.s}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24 md:py-32">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Loved by 1,312+ Shoppers</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">
              Hear it straight from <span className="italic text-primary">our community</span>.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { q: "This place has lots of little shops that have clothing, shoes, and accessories.", n: "Maria L." },
            { q: "Low prices, easy to access — bargain shopping at its best!", n: "Darryl P." },
            { q: "Always find something new every time I visit. The vendors are so welcoming.", n: "Aisha K." },
          ].map((r, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure className="rounded-3xl border border-border bg-card p-8 shadow-soft hover-lift h-full flex flex-col">
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug flex-1">"{r.q}"</blockquote>
                <figcaption className="mt-6 text-sm text-muted-foreground">— {r.n}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-16 shadow-elegant">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Come find your <span className="text-gradient-gold italic">favorite piece</span>.
              </h2>
              <p className="mt-4 text-primary-foreground/80 max-w-md">
                Open daily from 10:00 AM. Walk in, browse, and feel right at home.
              </p>
            </div>
            <div className="md:justify-self-end flex flex-wrap gap-3">
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-7 py-3.5 text-sm font-semibold hover:opacity-90 transition"
              >
                <MapPin className="h-4 w-4" /> Get Directions
              </Link>
              <a
                href="tel:+19132878008"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3.5 text-sm font-semibold hover:bg-primary-foreground/10 transition"
              >
                <Clock className="h-4 w-4" /> (913) 287-8008
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
