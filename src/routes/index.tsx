import { createFileRoute } from "@tanstack/react-router";
import { CakeSlice, Clock, Gem, MapPin, Palette, PartyPopper, Quote, Sparkles, Star } from "lucide-react";
import heroImg from "@/assets/cakes/hero.jpg";
import { Header, Logo, NAV_LINKS } from "@/components/site/Header";
import { WhatsAppButton, WhatsAppIcon } from "@/components/site/WhatsAppButton";
import { CAKES, CUSTOM_CAKES, REVIEWS, SHOP, type Cake } from "@/data/shop";
import {
  CONTACT_MESSAGE,
  CUSTOM_CAKE_MESSAGE,
  GENERAL_ORDER_MESSAGE,
  WHATSAPP_DISPLAY,
  cakeOrderLink,
  formatPrice,
  whatsappLink,
} from "@/lib/whatsapp";

const TITLE = "CAKE MH-48 — Fresh Cakes in Navi Mumbai | Order on WhatsApp";
const DESCRIPTION =
  "Freshly baked birthday, wedding, photo and custom cakes from CAKE MH-48, Navi Mumbai. Pick your cake and order in one tap on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Collection />
        <CustomCakes />
        <WhyChooseUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p> : null}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-hero">
      <div aria-hidden="true" className="absolute -left-24 top-10 -z-10 size-72 rounded-full bg-secondary blur-3xl" />
      <div aria-hidden="true" className="absolute -right-20 bottom-0 -z-10 size-80 rounded-full bg-accent/50 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="size-3.5 text-rose" /> Baked fresh in {SHOP.location}
          </p>
          <h1 className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.05] text-foreground sm:text-6xl xl:text-7xl">
            Every Celebration Deserves a <em className="text-rose">Beautiful</em> Cake.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted-foreground lg:mx-0">
            Freshly Baked Happiness, Made Just for You.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#collection"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              Explore Our Cakes
            </a>
            <WhatsAppButton href={whatsappLink(GENERAL_ORDER_MESSAGE)} size="lg">
              Order on WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm perspective-distant lg:max-w-md">
          <div className="hero-frame relative overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] lg:rounded-t-[14rem] border-8 border-card shadow-lift">
            <img
              src={heroImg}
              alt="Two-tier pink celebration cake with chocolate drip, berries and flowers"
              width={900}
              height={1125}
              fetchPriority="high"
              className="aspect-4/5 w-full object-cover"
            />
          </div>
          <div className="float-slow absolute -left-2 top-1/3 rounded-2xl bg-card px-4 py-3 shadow-lift sm:-left-8">
            <p className="font-display text-lg font-semibold leading-none text-primary">Fresh today</p>
            <p className="mt-1 text-xs text-muted-foreground">Baked every morning</p>
          </div>
          <div className="float-slower absolute -right-2 bottom-12 rounded-2xl bg-primary px-4 py-3 text-primary-foreground shadow-lift sm:-right-6">
            <p className="font-display text-lg font-semibold leading-none">Made to order</p>
            <p className="mt-1 text-xs opacity-80">Just the way you like it</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CakeCard({ cake }: { cake: Cake }) {
  return (
    <li id={`cake-${cake.id}`} className="reveal perspective-distant scroll-mt-24">
      <article className="tilt-card flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
        <div className="relative overflow-hidden">
          <img
            src={cake.image}
            alt={cake.name}
            width={900}
            height={900}
            loading="lazy"
            className="cake-photo aspect-square w-full object-cover"
          />
          {cake.tag ? (
            <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-soft">
              {cake.tag}
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-2xl font-semibold leading-tight text-foreground">{cake.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{cake.description}</p>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold text-primary">{formatPrice(cake.price)}</span>
            <span className="text-xs text-muted-foreground">sample price</span>
          </p>
          <WhatsAppButton href={cakeOrderLink(cake.name, cake.price)} className="mt-4 w-full">
            Place Order on WhatsApp
          </WhatsAppButton>
        </div>
      </article>
    </li>
  );
}

function Collection() {
  return (
    <section id="collection" className="scroll-mt-20 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Fresh from our oven"
          title="Our Cake Collection"
          text="Pick your favourite and tap the button — your order message is ready to send on WhatsApp."
        />
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CAKES.map((cake) => (
            <CakeCard key={cake.id} cake={cake} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function CustomCakes() {
  return (
    <section id="custom" className="scroll-mt-20 bg-blush px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Custom cakes"
          title="Make Your Celebration Special"
          text="Tell us your idea, theme or photo and we will turn it into a cake made only for you."
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:grid-rows-2">
          {CUSTOM_CAKES.map((item, index) => (
            <li
              key={item.title}
              className={
                index === 0
                  ? "reveal col-span-2 lg:row-span-2"
                  : "reveal"
              }
            >
              <figure className="custom-tile group relative h-full overflow-hidden rounded-3xl shadow-soft">
                <img
                  src={item.image}
                  alt={item.title}
                  width={900}
                  height={index === 0 ? 1125 : 900}
                  loading="lazy"
                  className={
                    index === 0
                      ? "cake-photo aspect-4/5 size-full object-cover sm:aspect-16/10 lg:aspect-auto"
                      : "cake-photo aspect-square size-full object-cover"
                  }
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-caption p-4 pt-12 text-cream sm:p-5 sm:pt-14">
                  <p className="font-display text-xl font-semibold leading-tight sm:text-2xl">{item.title}</p>
                  <p className="mt-1 text-xs opacity-90 sm:text-sm">{item.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="reveal mt-12 flex justify-center">
          <WhatsAppButton href={whatsappLink(CUSTOM_CAKE_MESSAGE)} size="lg" className="w-full sm:w-auto">
            Order Your Custom Cake on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

const REASONS = [
  { icon: CakeSlice, title: "Freshly Baked Cakes", text: "Every cake is baked fresh for your order, never kept on a shelf." },
  { icon: Gem, title: "Premium Ingredients", text: "Real chocolate, fresh cream and quality fruit in every bite." },
  { icon: Palette, title: "Beautiful Designs", text: "Hand-finished cakes that look as good as they taste." },
  { icon: PartyPopper, title: "Made for Every Celebration", text: "Birthdays, weddings, anniversaries and every happy day in between." },
];

function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-20 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Our promise" title="Why Choose Us?" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal">
              <div className="reason-card group h-full rounded-3xl border border-border/70 bg-card p-7 text-center shadow-soft">
                <span className="reason-icon mx-auto flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Icon className="size-7" strokeWidth={1.600} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-blush px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Happy customers" title="Sweet Words From Our Customers" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <li key={review.name} className="reveal">
              <figure className="reason-card relative flex h-full flex-col rounded-3xl bg-card p-7 shadow-soft">
                <Quote aria-hidden="true" className="absolute right-6 top-6 size-9 text-secondary" />
                <div className="flex gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className={i < review.rating ? "size-5 fill-gold text-gold" : "size-5 text-border"}
                    />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-foreground">
                  “{review.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">
                    {review.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-foreground">{review.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{review.occasion}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  const details = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: WHATSAPP_DISPLAY },
    { icon: MapPin, label: "Location", value: SHOP.location },
    { icon: Clock, label: "Business hours", value: `${SHOP.hours} · ${SHOP.hoursNote}` },
  ];
  return (
    <section id="contact" className="scroll-mt-20 px-5 py-20 lg:px-8 lg:py-28">
      <div className="reveal mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2.500rem] bg-primary p-8 text-primary-foreground shadow-lift sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-secondary">Get in touch</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Visit or message {SHOP.name}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed opacity-85">
            Have a question or a cake in mind? Message us on WhatsApp and we will reply with all the details.
          </p>
          <WhatsAppButton href={whatsappLink(CONTACT_MESSAGE)} size="lg" className="mt-8 w-full sm:w-auto">
            Chat with Us on WhatsApp
          </WhatsAppButton>
        </div>
        <ul className="grid gap-4">
          {details.map(({ icon: Icon, label, value }) => (
            <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl bg-primary-foreground/10 p-5">
              <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.2em] opacity-70">{label}</span>
                <span className="mt-1 block font-display text-xl font-semibold">{value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-blush px-5 pt-14 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.400fr_1fr_1.600fr_1.200fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Freshly baked happiness for every celebration in {SHOP.location}.
          </p>
        </div>
        <nav aria-label="Quick links">
          <h3 className="font-display text-xl font-semibold text-foreground">Quick Links</h3>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link text-muted-foreground hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Cake categories">
          <h3 className="font-display text-xl font-semibold text-foreground">Cake Categories</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {CAKES.map((cake) => (
              <li key={cake.id}>
                <a href={`#cake-${cake.id}`} className="nav-link text-muted-foreground hover:text-foreground">
                  {cake.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">Order Today</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            {WHATSAPP_DISPLAY}
            <br />
            {SHOP.hours}
          </p>
          <WhatsAppButton href={whatsappLink(GENERAL_ORDER_MESSAGE)} className="mt-4">
            Order on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
      <p
        suppressHydrationWarning
        className="mx-auto mt-12 max-w-7xl border-t border-border py-6 text-center text-xs text-muted-foreground"
      >
        © {new Date().getFullYear()} {SHOP.name}. All rights reserved.
      </p>
    </footer>
  );
}
