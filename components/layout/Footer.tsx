import { Mail, MapPin, Phone, Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/[0.16] bg-obsidian px-5 py-16 sm:px-8 lg:px-10">
      <div className="gold-rule absolute inset-x-0 top-0 opacity-60" />
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center border border-gold/[0.55] text-gold">
              <Scissors size={18} strokeWidth={1.6} />
            </span>
            <span className="font-display text-2xl text-pearl">Imperial Dishdasha</span>
          </div>
          <p className="mt-6 max-w-md text-sm leading-7 text-pearl/[0.62]">
            A luxury Omani tailoring house devoted to prestige, restraint, private service, and garments that move with quiet authority.
          </p>
        </div>

        <div>
          <h2 className="eyebrow !text-[0.65rem]">Private Atelier</h2>
          <div className="mt-6 space-y-4 text-sm text-pearl/[0.62]">
            <p className="flex gap-3">
              <MapPin className="mt-1 shrink-0 text-gold" size={16} />
              Muscat, Sultanate of Oman
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 shrink-0 text-gold" size={16} />
              +968 9000 0000
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 shrink-0 text-gold" size={16} />
              concierge@imperial-dishdasha.om
            </p>
          </div>
        </div>

        <div>
          <h2 className="eyebrow !text-[0.65rem]">The House</h2>
          <div className="mt-6 flex flex-col gap-3 text-sm text-pearl/[0.62]">
            {[
              ["Story", "/story"],
              ["Collections", "/collections"],
              ["Bespoke", "/bespoke"],
              ["Membership", "/membership"],
              ["Journal", "/journal"]
            ].map(([label, href]) => (
              <a key={href} href={href} className="nav-link w-fit transition hover:text-champagne">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="eyebrow !text-[0.65rem]">House Standard</h2>
          <p className="mt-6 text-sm leading-7 text-pearl/[0.62]">
            Bespoke measurements, curated fabrics, atelier production, and concierge delivery for men who expect precision before presentation.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/[0.10] pt-6 text-xs uppercase tracking-[0.2em] text-pearl/[0.42] sm:flex-row">
        <span>&copy; 2026 Imperial Dishdasha. All rights reserved.</span>
        <span>Crafted for Omani luxury menswear.</span>
      </div>
    </footer>
  );
}
