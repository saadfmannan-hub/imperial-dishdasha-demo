"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Menu, Phone, Scissors, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Story", href: "/story" },
  { label: "Collections", href: "/collections" },
  { label: "Bespoke", href: "/bespoke" },
  { label: "Membership", href: "/membership" },
  { label: "Journal", href: "/journal" }
];

export function LuxuryNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-gold/[0.14] bg-imperial/[0.82] shadow-deep-lift backdrop-blur-xl"
          : "bg-gradient-to-b from-black/40 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="/" className="group flex items-center gap-3" aria-label="Imperial Dishdasha home">
          <span className="flex h-11 w-11 items-center justify-center border border-gold/[0.55] bg-obsidian/[0.60] text-gold transition-all duration-500 group-hover:border-gold group-hover:shadow-gold-soft">
            <Scissors size={18} strokeWidth={1.6} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-2xl tracking-wide text-pearl">Imperial</span>
            <span className="block text-[0.62rem] uppercase tracking-[0.4em] text-champagne/[0.70]">Dishdasha</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-[0.78rem] uppercase tracking-[0.18em] text-pearl/[0.72] transition hover:text-champagne"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+96890000000"
            className="flex h-11 w-11 items-center justify-center border border-white/[0.15] bg-white/[0.03] text-pearl transition hover:border-gold/[0.60] hover:text-gold"
            aria-label="Call Imperial Dishdasha"
            title="Call Now"
          >
            <Phone size={18} strokeWidth={1.7} />
          </a>
          <a href="/private-consultation" className="group btn-gold !h-11 !px-5 !text-[0.68rem]">
            <CalendarDays size={16} strokeWidth={1.8} className="relative z-[1]" />
            <span className="relative z-[1]">Book Consultation</span>
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-white/[0.15] bg-white/[0.04] text-pearl lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          title="Open Menu"
        >
          <Menu size={22} strokeWidth={1.8} />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 bg-obsidian/[0.96] backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex h-full flex-col px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl text-pearl">Imperial Dishdasha</span>
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center border border-white/[0.15] text-pearl"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation"
                  title="Close Menu"
                >
                  <X size={22} strokeWidth={1.8} />
                </button>
              </div>

              <div className="mt-12 grid gap-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.45 }}
                    className="border-b border-white/[0.10] py-5 font-display text-4xl text-pearl"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-3 pb-4">
                <a
                  href="tel:+96890000000"
                  className="flex h-12 items-center justify-center gap-2 border border-white/[0.15] text-sm text-pearl"
                >
                  <Phone size={17} />
                  Call Now
                </a>
                <a
                href="/private-consultation"
                onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 bg-gold text-sm font-medium text-obsidian"
                >
                  <CalendarDays size={17} />
                  Book
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
