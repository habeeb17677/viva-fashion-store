import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import collectionImg from "@/assets/collection.jpg";
import shoesImg from "@/assets/shoes.jpg";
import accessoriesImg from "@/assets/accessories.jpg";
import heroImg from "@/assets/hero.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Viva Fashion Mart" },
      { name: "description", content: "Explore apparel, footwear, accessories and more from dozens of vendors at Viva Fashion Mart in Kansas City." },
      { property: "og:title", content: "Collections — Viva Fashion Mart" },
      { property: "og:description", content: "Apparel, footwear, accessories and more — under one roof." },
    ],
  }),
  component: Collections,
});

const items = [
  { img: collectionImg, title: "Apparel", desc: "Tops, dresses, denim and jackets across every season.", price: "From $9", tone: "bg-rose-50" },
  { img: shoesImg, title: "Footwear", desc: "Sneakers, heels, boots and sandals at clearance prices.", price: "From $14", tone: "bg-amber-50" },
  { img: accessoriesImg, title: "Accessories", desc: "Bags, sunglasses, jewelry, scarves & belts.", price: "From $5", tone: "bg-emerald-50" },
  { img: heroImg, title: "Kids & Family", desc: "Adorable looks for the little ones.", price: "From $7", tone: "bg-sky-50" },
  { img: collectionImg, title: "Activewear", desc: "Move easy in pieces built for daily life.", price: "From $12", tone: "bg-violet-50" },
  { img: accessoriesImg, title: "Special Occasion", desc: "Statement looks for weddings and parties.", price: "From $19", tone: "bg-pink-50" },
];

function Collections() {
  return (
    <>
      <section className="relative bg-secondary/60 py-20 md:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Browse The Mart</span>
          <h1 className="font-display text-5xl md:text-7xl font-bold mt-4 leading-[0.95]">
            Our <span className="italic text-primary">Collections</span>.
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-muted-foreground">
            A walk through Viva Fashion Mart is a walk through dozens of mini
            boutiques. Here's a taste of what you'll find on our racks today.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 120}>
              <article className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover-lift flex flex-col">
                <div className={`aspect-[4/3] overflow-hidden ${it.tone}`}>
                  <img
                    src={it.img}
                    alt={it.title}
                    loading="lazy"
                    width={900}
                    height={700}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl">{it.title}</h3>
                    <span className="text-sm font-semibold text-accent">{it.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 flex-1">{it.desc}</p>
                  <Link to="/visit" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary story-link self-start">
                    Visit to shop <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="rounded-[2rem] bg-gradient-gold p-10 md:p-14 text-gold-foreground shadow-elegant text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold">Want the full picture?</h2>
          <p className="mt-4 max-w-xl mx-auto opacity-90">Stock changes weekly. The only way to see it all is to come in.</p>
          <Link to="/visit" className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-semibold hover:opacity-90 transition">
            Plan your visit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
