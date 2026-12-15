import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SHOP } from "@/data/shop";
import { GENERAL_ORDER_MESSAGE, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#collection", label: "Our Cakes" },
  { href: "#custom", label: "Custom Cakes" },
  { href: "#why", label: "Why Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Logo() {
  return (
    <a href="#home" className="flex min-w-0 items-center gap-2.5">
      <img src="/favicon.svg" alt="" width={36} height={36} className="size-9 shrink-0 rounded-xl" />
      <span className="truncate font-display text-xl font-semibold tracking-wide text-foreground">
        {SHOP.name}
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:flex lg:justify-between lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link text-sm font-medium text-foreground/80 hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppButton href={whatsappLink(GENERAL_ORDER_MESSAGE)} className="hidden sm:inline-flex">
            Order Now
          </WhatsAppButton>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border/60 bg-background px-5 pb-5 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/50 py-3.5 font-display text-lg text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppButton href={whatsappLink(GENERAL_ORDER_MESSAGE)} className="mt-4 w-full">
            Order on WhatsApp
          </WhatsAppButton>
        </nav>
      ) : null}
    </header>
  );
}
