import Image from "next/image";
import { gallery, menu, occasions, photos, reviews, site, steps } from "@/content/site";
import CopyButton from "./CopyButton";
import Faq from "./Faq";
import { ArrowIcon, ClockIcon, FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, TikTokIcon, WhatsAppIcon } from "./icons";
import Parallax from "./Parallax";
import Tilt from "./Tilt";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export function Marquee() {
  const words = ["Bizcocho dominicano", "Flan", "Tres leches", "Flancocho", "Beso de ángel", "Cheesecake", "Cupcakes", "Quesitos", "Pudín de pan", "Mesas de dulces", "Cakesicles", "Cake pops"];
  const row = [...words, ...words];
  return (
    <div aria-hidden className="marquee overflow-hidden border-y border-white/10 bg-plum-deep py-4 text-blush">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-[1.35rem] italic">
        {row.map((w, k) => (
          <span key={k} className="flex items-center gap-10">
            {w}
            <span className="text-rose not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Menu() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(252_228_228/0.9),transparent)]" />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div data-reveal>
            <p className="kicker text-berry">The menu</p>
            <h2 id="menu-title" className="display mt-3 max-w-[14ch] text-[clamp(2.3rem,5.4vw,4.4rem)]">
              Dominican classics, <em className="text-plum">by the pound.</em>
            </h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-muted">
              Prices from the bakery&rsquo;s latest holiday menu. Sizes, flavours and today&rsquo;s prices are confirmed when you order.
            </p>
          </div>
          <div data-reveal style={i(1)}>
            <div className="relative rotate-[-3deg] rounded-[1.4rem] bg-plum-deep px-7 py-6 text-white shadow-[0_30px_60px_-25px_rgb(85_58_118/0.9)]">
              <p className="kicker text-lilac">Por encargo</p>
              <p className="mt-1 font-display text-[2.4rem] leading-none">
                Cakes from <span className="text-blush italic">$20</span>
              </p>
              <p className="mt-2 text-sm text-white/75">Made to order. Call or WhatsApp for a quote.</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {menu.map((m, k) => (
            <div key={m.group} data-reveal style={i(k)}>
              <Tilt className="h-full">
                <article className="relative h-full rounded-[1.4rem] border border-line bg-white p-7 shadow-[0_2px_4px_rgb(38_24_50/0.04),0_30px_60px_-30px_rgb(38_24_50/0.25)]">
                  <p className="kicker text-berry">{m.es}</p>
                  <h3 className="mt-2 font-display text-[1.75rem] leading-tight">{m.group}</h3>
                  <ul className="mt-5 space-y-4">
                    {m.items.map((it) => (
                      <li key={it.name} className="flex items-baseline gap-3">
                        <span className="min-w-0">
                          <span className="block font-semibold">{it.name}</span>
                          {it.detail && <span className="block text-sm text-muted">{it.detail}</span>}
                        </span>
                        <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-plum/25" />
                        <span className="shrink-0 font-bold whitespace-nowrap text-plum-deep tabular-nums">{it.price}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Occasions() {
  return (
    <section aria-labelledby="occ-title" className="bg-petal py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div data-reveal>
          <p className="kicker text-berry">Celebrations</p>
          <h2 id="occ-title" className="display mt-3 max-w-[18ch] text-[clamp(2.3rem,5.4vw,4.4rem)]">
            From first birthdays to <em className="text-plum">quince años.</em>
          </h2>
        </div>
        <div className="mt-16 space-y-24 sm:space-y-32">
          {occasions.map((o, k) => (
            <article key={o.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${k % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <DepthStack photos={o.photos} />
              <div data-reveal>
                <p className="kicker text-berry">{o.es}</p>
                <h3 className="display mt-3 text-[clamp(2rem,3.6vw,3rem)]">{o.title}</h3>
                <p className="mt-4 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted">{o.body}</p>
                <a href={site.whatsapp} target="_blank" rel="noopener" className="slink mt-6 inline-flex items-center gap-2 font-bold text-plum-deep">
                  Ask about yours <ArrowIcon className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Three photos at three depths: the back one drifts least, the front one most. */
function DepthStack({ photos: ps }: { photos: typeof photos.heroes[] }) {
  const [a, b, c] = ps;
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[34rem]" aria-hidden={false}>
      <Parallax distance={14} className="absolute top-0 left-0 w-[52%]">
        <div data-wipe className="relative aspect-[3/4] overflow-hidden rounded-[1.2rem] shadow-[0_30px_60px_-30px_rgb(38_24_50/0.5)]">
          <Image src={a.src} alt={a.alt} fill sizes="(min-width:1024px) 280px, 50vw" className="object-cover" />
        </div>
      </Parallax>
      <Parallax distance={28} className="absolute top-[14%] right-0 w-[46%]">
        <div data-wipe style={i(1)} className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] shadow-[0_40px_70px_-30px_rgb(38_24_50/0.55)]">
          <Image src={b.src} alt={b.alt} fill sizes="(min-width:1024px) 250px, 45vw" className="object-cover" />
        </div>
      </Parallax>
      <Parallax distance={42} className="absolute bottom-[-6%] left-[30%] w-[36%]">
        <div data-wipe style={i(2)} className="relative aspect-square overflow-hidden rounded-[1.2rem] ring-6 ring-petal shadow-[0_50px_80px_-30px_rgb(38_24_50/0.6)]">
          <Image src={c.src} alt={c.alt} fill sizes="(min-width:1024px) 200px, 35vw" className="object-cover" />
        </div>
      </Parallax>
    </div>
  );
}

export function Story() {
  return (
    <section id="story" data-dark-section aria-labelledby="story-title" className="on-dark grain relative overflow-hidden bg-dusk py-24 text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-1/3 left-1/4 size-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(205_185_230/0.16),transparent)]" />
      <div className="relative mx-auto grid max-w-[90rem] gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[36rem]">
          <Parallax distance={18} className="absolute top-0 left-0 w-[70%]">
            <div data-wipe className="relative aspect-square overflow-hidden rounded-[1.4rem] shadow-[0_50px_90px_-30px_rgb(0_0_0/0.8)]">
              <Image src={photos.storefront.src} alt={photos.storefront.alt} fill sizes="(min-width:1024px) 400px, 70vw" className="object-cover" />
            </div>
          </Parallax>
          <Parallax distance={36} className="absolute right-0 bottom-[16%] w-[42%]">
            <div data-wipe style={i(1)} className="relative aspect-[2/3] overflow-hidden rounded-[1.2rem] ring-6 ring-dusk shadow-[0_50px_90px_-30px_rgb(0_0_0/0.85)]">
              <Image src={photos.certificate.src} alt={photos.certificate.alt} fill sizes="(min-width:1024px) 240px, 42vw" className="object-cover" />
            </div>
          </Parallax>
          <Parallax distance={26} className="absolute bottom-0 left-[8%] w-[56%]">
            <div data-wipe style={i(2)} className="relative aspect-[3/2] overflow-hidden rounded-[1.2rem] ring-6 ring-dusk shadow-[0_50px_90px_-30px_rgb(0_0_0/0.85)]">
              <Image src={photos.crowd.src} alt={photos.crowd.alt} fill sizes="(min-width:1024px) 320px, 56vw" className="object-cover" />
            </div>
          </Parallax>
        </div>

        <div data-reveal>
          <p className="kicker text-lilac">Our story</p>
          <h2 id="story-title" className="display mt-3 text-[clamp(2.3rem,5.4vw,4.4rem)]">
            It started with <em className="text-rose">$35 and a flan.</em>
          </h2>
          <div className="mt-6 max-w-[48ch] space-y-4 text-[1.05rem] leading-relaxed text-white/80">
            <p>
              In 2009, during a hard season for her family, Danaris Mazara&rsquo;s mother gave her $35 for groceries. She used it to make her
              niece&rsquo;s flan recipe and sold it to her coworkers. That first sale showed her she could run a business.
            </p>
            <p>
              She named the bakery after her daughter, Grace. The team is from Lawrence, and the woman who first taught her to decorate cakes
              went on to work beside her.
            </p>
            <p>
              In December 2025 Sweet Grace opened its doors at 100 Essex Street with a ribbon cutting, surrounded by family, friends and
              neighbours.
            </p>
          </div>
          <figure className="mt-9 border-l-2 border-rose pl-5">
            <blockquote className="font-display text-[1.6rem] leading-snug italic">&ldquo;Never give up if you have an idea.&rdquo;</blockquote>
            <figcaption className="mt-2 text-sm text-white/65">Danaris Mazara, to CBS Boston</figcaption>
          </figure>
          <p className="mt-8 text-sm text-white/60">&ldquo;Todo lo puedo en Cristo que me fortalece.&rdquo; Filipenses 4:13</p>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-berry">From the order book</p>
            <h2 id="gallery-title" className="display mt-3 max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.4rem)]">
              Names, numbers <em className="text-plum">and favourite things.</em>
            </h2>
          </div>
          <a href={site.instagram} target="_blank" rel="noopener" className="btn btn-ghost text-plum-deep">
            <InstagramIcon className="size-5" /> More on Instagram
          </a>
        </div>
        <ul className="mt-12 columns-2 gap-4 sm:gap-5 md:columns-3 lg:columns-4">
          {gallery.map((g, k) => (
            <li key={g.src} className="mb-4 break-inside-avoid sm:mb-5">
              <div data-wipe style={i(k % 4)} className="group relative overflow-hidden rounded-[1.1rem] bg-blush">
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(min-width:1024px) 22vw, (min-width:768px) 31vw, 47vw"
                  className="h-auto w-full transition-[scale] duration-700 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" data-dark-section aria-labelledby="reviews-title" className="on-dark grain relative overflow-hidden bg-night py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div data-reveal className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="kicker text-lilac">Reviews</p>
            <h2 id="reviews-title" className="display mt-3 max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.4rem)]">
              &ldquo;Los mejores bizcochos <em className="text-rose">de Lawrence.&rdquo;</em>
            </h2>
          </div>
          <p className="font-display text-[clamp(3.5rem,7vw,6rem)] leading-none text-blush">
            {site.rating.percent}%
            <span className="mt-2 block font-sans text-sm text-white/70">of {site.rating.count} Facebook reviewers recommend Sweet Grace</span>
          </p>
        </div>
      </div>
      <ul className="stage mx-auto mt-14 flex max-w-[90rem] snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-4 pb-10 sm:px-8 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {reviews.map((r, k) => (
          <li key={r.name} data-reveal style={i(k % 3)} className="w-[82vw] max-w-[24rem] shrink-0 snap-center lg:w-auto lg:max-w-none">
            <figure
              className={`panel sheen relative! flex h-full flex-col justify-between bg-velvet p-7 ${k % 3 === 1 ? "lg:translate-y-8" : ""}`}
            >
              <blockquote className="font-display text-[1.35rem] leading-snug italic">
                &ldquo;{r.quote}&rdquo;
                {r.translation && <span className="mt-3 block font-sans text-sm leading-relaxed text-white/65 not-italic">{r.translation}</span>}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-2 text-sm text-white/75">
                <FacebookIcon className="size-4 text-lilac" /> {r.name} recommends Sweet Grace
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div data-reveal>
          <p className="kicker text-berry">How to order</p>
          <h2 id="visit-title" className="display mt-3 max-w-[15ch] text-[clamp(2.3rem,5.4vw,4.4rem)]">
            Message, plan it, <em className="text-plum">pick it up.</em>
          </h2>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, k) => (
            <li key={s.title} data-reveal style={i(k)} className="border-t border-line pt-6">
              <span className="font-display text-[3.2rem] leading-none text-rose italic">{k + 1}</span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div data-reveal className="stage">
            <div className="relative overflow-hidden rounded-[1.4rem] border border-line bg-white shadow-[0_2px_4px_rgb(38_24_50/0.05),0_50px_90px_-40px_rgb(38_24_50/0.45)] lg:[transform:rotateY(8deg)_rotateX(4deg)]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="size-2.5 rounded-full bg-[#ef8a8a]" />
                <span className="size-2.5 rounded-full bg-[#f2c879]" />
                <span className="size-2.5 rounded-full bg-[#9fd49b]" />
                <span className="ml-3 truncate text-xs text-muted">100 Essex St, Lawrence, MA 01840</span>
              </div>
              <iframe
                title="Map showing Sweet Grace Heavenly Cakes at 100 Essex St, Lawrence"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-[4/3] w-full border-0 sm:aspect-[16/10]"
              />
            </div>
          </div>

          <div data-reveal style={i(1)}>
            <h3 className="display text-[clamp(1.9rem,3.4vw,2.8rem)]">Visit the bakery</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-4">
                <PinIcon className="mt-0.5 size-6 shrink-0 text-plum" />
                <span>
                  <span className="block font-semibold">100 Essex St, Lawrence, MA 01840</span>
                  <a href={site.mapsUrl} target="_blank" rel="noopener" className="slink text-sm font-bold text-plum-deep">
                    Get directions
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <ClockIcon className="mt-0.5 size-6 shrink-0 text-plum" />
                <span>
                  <span className="block font-semibold">Orders taken {site.orderHours}</span>
                  <span className="text-sm text-muted">In-store pickup</span>
                </span>
              </li>
              <li className="flex gap-4">
                <PhoneIcon className="mt-0.5 size-6 shrink-0 text-plum" />
                <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <a href={`tel:${site.phone.tel}`} className="slink font-semibold">{site.phone.display}</a>
                  <CopyButton value={site.phone.display} label="Copy" />
                  <a href={`tel:${site.phone2.tel}`} className="slink font-semibold">{site.phone2.display}</a>
                </span>
              </li>
              <li className="flex gap-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center text-plum">@</span>
                <span className="flex flex-wrap items-center gap-3">
                  <a href={`mailto:${site.email}`} className="slink font-semibold">{site.email}</a>
                  <CopyButton value={site.email} label="Copy" />
                </span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary">
                <WhatsAppIcon className="size-5" /> Order on WhatsApp
              </a>
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="btn btn-ghost text-plum-deep">
                Directions <ArrowIcon className="arrow size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-petal py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="kicker text-berry">Questions</p>
          <h2 id="faq-title" className="display mt-3 text-[clamp(2.3rem,5.4vw,4.4rem)]">
            Good to <em className="text-plum">know.</em>
          </h2>
        </div>
        <div data-reveal style={i(1)}>
          <Faq />
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section data-dark-section aria-labelledby="close-title" className="on-dark grain relative overflow-hidden bg-night py-24 text-center text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-1/2 mx-auto size-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(205_185_230/0.22),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-5" data-reveal>
        <Image src="/images/sg/logo-256.webp" alt="" width={256} height={256} className="mx-auto size-24 rounded-full shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]" />
        <h2 id="close-title" className="display mt-8 text-[clamp(2.4rem,6vw,4.8rem)]">
          Tell us the day. <em className="text-rose">We&rsquo;ll bake the cake.</em>
        </h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-light">
            <WhatsAppIcon className="size-5" /> Order on WhatsApp
          </a>
          <a href={`tel:${site.phone.tel}`} className="btn btn-ghost">
            <PhoneIcon className="size-[18px]" /> Call {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-[#0f0816] pt-14 pb-28 text-white/75 md:pb-14">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <Image src="/images/sg/logo-256.webp" alt="" width={256} height={256} className="size-14 rounded-full" />
          <div>
            <p className="font-display text-xl text-white italic">Sweet Grace Heavenly Cakes</p>
            <p className="text-sm">100 Essex St, Lawrence, MA 01840</p>
          </div>
        </div>
        <div className="flex gap-3">
          {[
            { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
            { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
            { href: site.tiktok, label: "TikTok", Icon: TikTokIcon },
          ].map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="btn btn-ghost !min-h-11 !w-11 !p-0">
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[90rem] flex-wrap justify-between gap-4 border-t border-white/10 px-5 pt-6 text-xs text-white/55 sm:px-8">
        <p>© {site.legalName}. Photos by Sweet Grace Heavenly Cakes.</p>
        <p>Orders by WhatsApp or phone, {site.orderHours}.</p>
        <p>Website by <a href="https://hemkamli.vercel.app/" target="_blank" rel="noopener" className="slink text-white/80">Hem Kamli</a></p>
      </div>
    </footer>
  );
}
