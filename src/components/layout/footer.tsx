import { AtSign, ArrowUp, Globe, Mail, MapPin, MessageCircle, Phone, Pizza } from "lucide-react";
import Link from "next/link";
import { env } from "@/lib/env";

const exploreLinks = [
  { label: "Browse full menu", href: "/menu" },
  { label: "Featured menu", href: "/#menu" },
  { label: "Pizza categories", href: "/#categories" },
  { label: "Why PizzaHub", href: "/#why-us" },
  { label: "How it works", href: "/#how-it-works" },
];

const vendorLinks = [
  { label: "Become a partner", href: "/sign-up" },
  { label: "Vendor sign in", href: "/sign-in" },
  { label: "Partner support", href: "mailto:partners@pizzahub.com" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com", icon: AtSign },
  { label: "Facebook", href: "https://www.facebook.com", icon: MessageCircle },
  { label: "Find us online", href: "https://www.google.com/maps", icon: Globe },
];

export function Footer() {
  return (
    <footer id="locations" className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-red/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${env.appName} home`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red text-white">
                <Pizza size={22} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold">{env.appName}</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                  Wood-fired · Local
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Neighborhood pizza, made with slow-fermented dough and delivered with care. Find your
              next favorite slice from a local kitchen you can trust.
            </p>
            <Link
              href="/menu"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink transition-colors hover:bg-cream"
            >
              Explore the menu
            </Link>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-orange hover:text-orange"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">Explore</h2>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">For vendors</h2>
            <ul className="mt-4 space-y-3">
              {vendorLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-semibold text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">Get in touch</h2>
            <ul className="mt-4 space-y-3 text-sm font-semibold text-white/60">
              <li>
                <a
                  href="mailto:hello@pizzahub.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail size={15} className="shrink-0 text-orange" />
                  hello@pizzahub.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+15550102030"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone size={15} className="shrink-0 text-orange" />
                  +1 (555) 010-2030
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-orange" />
                Serving Downtown, Riverside & Midtown
              </li>
              <li className="text-white/40">Open daily · 11am–11pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-white/40">
            © 2026 {env.appName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="text-xs font-semibold text-white/35">Fresh dough. Real ingredients. Local love.</p>
            <a
              href="#home"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-orange hover:text-orange"
              aria-label="Back to top"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
