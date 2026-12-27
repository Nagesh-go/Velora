import Link from "next/link";
import { readStore } from "@/lib/store";
import { ServiceCard } from "@/components/ServiceCard";
import { QuickBookButton } from "@/components/QuickBookButton";
import { durationLabel, inr } from "@/lib/format";

export default function HomePage() {
  const { settings, categories, services, reviews, portfolio } = readStore();
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
  const featured = services.filter((s) => s.featured).slice(0, 6);
  const trending = services.filter((s) => s.trending || s.bestseller).slice(0, 4);
  const approved = reviews.filter((r) => r.approved).slice(0, 3);
  const gallery = portfolio.filter((p) => p.kind === "look").slice(0, 4);
  const signature = services[0];

  return (
    <div>
      <section className="border-b border-nude bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 lg:grid-cols-12 lg:py-20">
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-nude bg-blush/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-ink">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              Bandra West, Mumbai · {settings.artistName}
            </span>

            <h1 className="animate-fade-up font-display text-4xl leading-[1.08] text-ink sm:text-6xl">
              {settings.tagline}
            </h1>

            <p className="animate-fade-up delay-1 max-w-xl text-base leading-8 text-ink/75">
              {settings.about}
            </p>

            <div className="animate-fade-up delay-2 flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/book"
                className="rounded-full bg-primary px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-ivory transition hover:bg-primary-deep"
              >
                Book an Appointment
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-nude bg-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-ink transition hover:border-gold hover:bg-blush/60"
              >
                Explore Our Styles
              </Link>
            </div>

            <div className="mt-2 grid w-full grid-cols-3 gap-4 border-t border-nude pt-6">
              <div>
                <p className="font-display text-3xl text-ink">450+</p>
                <p className="text-xs text-ink/60">Brides Styled</p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">4.9 ★</p>
                <p className="text-xs text-ink/60">Client Rating</p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">8 yrs</p>
                <p className="text-xs text-ink/60">Editorial Craft</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-nude bg-white shadow-[var(--shadow-soft)]">
              <img
                src="/images/hero-atelier.jpg"
                alt="VELORA beauty atelier"
                className="aspect-[4/3] w-full object-cover"
              />
              {signature && (
                <div className="flex items-center justify-between gap-4 border-t border-nude bg-white px-6 py-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-primary">
                      Featured Signature
                    </p>
                    <p className="font-display text-xl text-ink">{signature.name}</p>
                  </div>
                  <span className="rounded-full bg-blush px-4 py-1.5 text-sm font-medium text-primary">
                    {inr(signature.price)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-nude bg-blush/35 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-primary">Curated Menu</p>
              <h2 className="font-display mt-2 text-4xl sm:text-5xl">Featured Beauty Services</h2>
            </div>
            <Link
              href="/services"
              className="text-xs uppercase tracking-[0.18em] text-primary hover:underline"
            >
              View all {services.length} services →
            </Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s) => (
              <ServiceCard key={s.id} service={s} categoryName={categoryMap.get(s.categoryId)} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-nude bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-xs uppercase tracking-[0.28em] text-primary">Lookbook Favorites</p>
          <h2 className="font-display mt-2 text-4xl sm:text-5xl">Best-Selling & Trending Styles</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trending.map((s) => (
              <article
                key={s.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-nude bg-white transition hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative aspect-[3/4] overflow-hidden bg-blush/50">
                    <img
                      src={s.imageUrl}
                      alt={s.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    {(s.bestseller || s.trending) && (
                      <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                        {s.bestseller ? "Bestseller" : "Trending"}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-2xl text-ink">{s.name}</h3>
                      <span className="shrink-0 text-sm font-medium text-primary">{inr(s.price)}</span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-ink/65">{s.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-nude/60 px-5 py-4">
                  <span className="text-xs text-ink/50">{durationLabel(s.durationMinutes)}</span>
                  <QuickBookButton
                    service={s}
                    label="Book this look"
                    className="rounded-full border border-nude bg-blush px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] text-ink transition hover:border-primary hover:bg-primary hover:text-ivory"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-nude bg-blush py-20">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-xs uppercase tracking-[0.28em] text-primary">Client Stories</p>
          <h2 className="font-display mt-2 text-4xl sm:text-5xl">Loved by Brides & Studio Guests</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {approved.map((r) => (
              <blockquote
                key={r.id}
                className="flex flex-col justify-between rounded-3xl border border-nude bg-white p-7"
              >
                <div>
                  <p className="text-sm text-primary">{"★".repeat(r.rating)}</p>
                  <p className="mt-4 text-sm leading-7 text-ink/80">“{r.comment}”</p>
                </div>
                <footer className="mt-6 border-t border-nude/60 pt-4 text-xs uppercase tracking-[0.16em] text-ink">
                  {r.name}
                </footer>
              </blockquote>
            ))}
          </div>
          <Link
            href="/reviews"
            className="mt-8 inline-block text-xs uppercase tracking-[0.18em] text-primary hover:underline"
          >
            Read all reviews →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-primary">Studio Journal</p>
            <h2 className="font-display mt-2 text-4xl sm:text-5xl">Inside the Studio Gallery</h2>
          </div>
          <Link
            href="/portfolio"
            className="rounded-full border border-nude bg-blush px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:border-primary"
          >
            Full portfolio →
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((p) => (
            <Link
              key={p.id}
              href="/portfolio"
              className="group overflow-hidden rounded-2xl border border-nude bg-blush/50"
            >
              <img
                src={p.imageUrl}
                alt={p.title}
                loading="lazy"
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
