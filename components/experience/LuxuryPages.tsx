"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Gem, LockKeyhole } from "lucide-react";
import { LuxuryAssistant } from "@/components/ai/LuxuryAssistant";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { LuxuryNav } from "@/components/navigation/LuxuryNav";
import {
  collections,
  imageSet,
  journalEntries,
  memberships,
  tailoringSteps
} from "@/lib/data";

function PageWrap({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LuxuryNav />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
      <LuxuryAssistant />
    </>
  );
}

function EditorialHero({
  eyebrow,
  title,
  copy,
  image,
  align = "end"
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  align?: "center" | "end";
}) {
  return (
    <section className="noise-layer relative isolate min-h-[92svh] overflow-hidden px-5 pb-12 pt-28 sm:px-8 lg:px-10">
      <Image src={image} alt={title} fill priority sizes="100vw" className="absolute inset-0 -z-20 scale-105 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_18%,rgba(212,175,55,0.13),transparent_24rem),linear-gradient(90deg,rgba(61,0,16,0.97)_0%,rgba(61,0,16,0.78)_38%,rgba(10,10,10,0.42)_72%,rgba(10,10,10,0.78)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(180deg,rgba(61,0,16,0),rgba(10,10,10,0.98))]" />
      <span className="light-beam -z-[5]" aria-hidden />
      <span className="spotlight -z-[5] right-[8%] top-[14%] h-72 w-72" aria-hidden />

      <div
        className={`mx-auto flex min-h-[calc(92svh-10rem)] max-w-7xl ${
          align === "center" ? "items-center justify-center text-center" : "items-end"
        }`}
      >
        <Reveal className="max-w-5xl">
          <p className={`eyebrow mb-6 ${align === "center" ? "eyebrow-center" : ""}`}>{eyebrow}</p>
          <h1 className="display-title text-6xl text-pearl sm:text-7xl lg:text-[5.75rem]">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-pearl/[0.74] md:text-xl">{copy}</p>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-[0.6rem] uppercase tracking-[0.4em] text-gold/70">Scroll</span>
        <span className="relative h-9 w-px bg-gold/30">
          <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 animate-scroll-cue bg-gold" />
        </span>
      </div>
    </section>
  );
}

function GoldLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group btn-gold">
      <span className="relative z-[1]">{children}</span>
      <ArrowRight size={16} className="relative z-[1] transition group-hover:translate-x-1" />
    </Link>
  );
}

function GhostLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group btn-ghost">
      <span className="relative z-[1]">{children}</span>
      <ArrowRight size={16} className="relative z-[1] transition group-hover:translate-x-1" />
    </Link>
  );
}

export function LuxuryHomePage() {
  return (
    <PageWrap>
      <section className="noise-layer relative isolate min-h-[calc(100svh-34px)] overflow-hidden px-5 pb-12 pt-28 sm:px-8 lg:px-10">
        <Image src={imageSet.hero} alt="Imperial Dishdasha private luxury house" fill priority sizes="100vw" className="absolute inset-0 -z-20 scale-105 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_28%,rgba(212,175,55,0.14),transparent_23rem),linear-gradient(90deg,rgba(61,0,16,0.98)_0%,rgba(61,0,16,0.74)_36%,rgba(10,10,10,0.2)_72%,rgba(10,10,10,0.8)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(180deg,rgba(61,0,16,0),rgba(10,10,10,0.98))]" />
        <span className="light-beam -z-[5]" aria-hidden />
        <span className="spotlight -z-[5] right-[10%] top-[20%] h-80 w-80" aria-hidden />

        <div className="mx-auto grid min-h-[calc(100svh-12rem)] max-w-7xl items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
          <Reveal className="pb-4">
            <p className="eyebrow mb-6">Imperial Dishdasha &middot; Private Omani House</p>
            <h1 className="display-title max-w-4xl text-6xl text-pearl sm:text-7xl lg:text-8xl">
              Bespoke Presence For Men Who Do Not Need To <span className="gold-foil animate-shimmer">Announce It</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-pearl/[0.74]">
              A private tailoring experience shaped by Omani heritage, rare fabrics, and the quiet discipline of world-class service.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <GoldLink href="/private-consultation">Request Private Access</GoldLink>
              <GhostLink href="/collections">Enter Collections</GhostLink>
            </div>
          </Reveal>
          <Reveal delay={0.18} direction="left" className="hidden lg:block">
            <div className="luxury-frame gilded p-8">
              <p className="eyebrow">House Standard</p>
              <p className="mt-6 font-display text-4xl leading-tight text-pearl">
                Every garment begins as a private appointment, not a transaction.
              </p>
              <div className="gold-rule mt-7" />
              <p className="mt-6 text-sm leading-7 text-pearl/[0.6]">
                Muscat atelier &middot; By appointment &middot; Concierge worldwide
              </p>
            </div>
          </Reveal>
        </div>

        <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="text-[0.6rem] uppercase tracking-[0.4em] text-gold/70">Scroll</span>
          <span className="relative h-9 w-px bg-gold/30">
            <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 animate-scroll-cue bg-gold" />
          </span>
        </div>
      </section>

      <section className="section-shell bg-obsidian">
        <Reveal className="mx-auto mb-12 max-w-7xl">
          <p className="eyebrow">The House</p>
          <h2 className="mt-5 display-title text-4xl text-pearl md:text-5xl">Three Doors Into The House</h2>
        </Reveal>
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            ["The Story", "Omani heritage, private service, and house discipline.", "/story"],
            ["The Collections", "Five expressions of refined dishdasha presence.", "/collections"],
            ["The Appointment", "A request for access to the private fitting room.", "/private-consultation"]
          ].map(([title, copy, href], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <Link href={href} className="group hover-lift relative block min-h-[320px] overflow-hidden border border-gold/[0.18] bg-[linear-gradient(145deg,rgba(107,0,24,0.24),rgba(255,255,255,0.025))] p-8 hover:-translate-y-1.5 hover:border-gold/[0.58] hover:shadow-gold gold-corners">
                <p className="font-display text-3xl text-gold/80">0{index + 1}</p>
                <h2 className="mt-10 display-title text-5xl text-pearl">{title}</h2>
                <p className="mt-6 text-sm leading-7 text-pearl/[0.66]">{copy}</p>
                <span className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                  Enter <ArrowRight size={15} className="transition group-hover:translate-x-2" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell bg-[linear-gradient(180deg,#0A0A0A,#3D0010)]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <Reveal>
            <p className="eyebrow mb-6">Desired, Not Displayed</p>
            <h2 className="display-title text-5xl leading-tight text-pearl md:text-7xl">A House Built Around <span className="gold-foil">Access</span></h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="max-w-3xl text-lg leading-9 text-pearl/[0.70]">
              Imperial Dishdasha does not behave like a fashion shop. It behaves like a private room: measured, quiet, intentional, and prepared for men whose time and presence matter.
            </p>
          </Reveal>
        </div>
      </section>
    </PageWrap>
  );
}

export function StoryExperiencePage() {
  return (
    <PageWrap>
      <EditorialHero
        eyebrow="House Story"
        title="The Art Of Omani Luxury"
        copy="A narrative of restraint, proportion, service, and heritage carried through every collar, cuff, and private fitting."
        image={imageSet.atelier}
      />
      <section className="section-shell bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal direction="right" className="relative min-h-[620px] overflow-hidden border border-gold/[0.22] image-vignette">
            <Image src={imageSet.collection} alt="Imperial Dishdasha heritage salon" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="space-y-10">
            {[
              ["Heritage", "The dishdasha is treated as cultural architecture: clean, composed, and deeply Omani."],
              ["Craft", "The atelier studies posture, proportion, climate, and the fall of fabric before a single finish is approved."],
              ["Service", "Private appointments are prepared like a house visit, with fabric, timing, and advisor attention arranged before arrival."]
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="border-l border-gold/[0.60] bg-white/[0.025] p-6">
                  <h2 className="display-title text-5xl text-pearl">{title}</h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-pearl/[0.68]">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageWrap>
  );
}

export function CollectionsExperiencePage() {
  return (
    <PageWrap>
      <EditorialHero
        eyebrow="Editorial Catalogue"
        title="Five Collections, One Standard Of Presence"
        copy="A restrained catalogue of Omani luxury, designed around ceremony, leadership, house style, heritage, and private rarity."
        image={imageSet.collection}
      />
      <section className="section-shell bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {collections.map((collection, index) => (
            <Reveal key={collection.slug} delay={index * 0.06}>
              <Link href={`/collections/${collection.slug}`} className="group hover-lift gold-corners relative block min-h-[560px] overflow-hidden border border-gold/[0.18] image-vignette hover:-translate-y-1 hover:border-gold/[0.58] hover:shadow-gold">
                <Image src={collection.image} alt={collection.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(61,0,16,0.05),rgba(10,10,10,0.9))]" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold">0{index + 1} &middot; {collection.mood}</p>
                  <h2 className="mt-4 display-title text-5xl text-pearl transition-colors duration-500 group-hover:text-champagne">{collection.title}</h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-pearl/[0.70]">{collection.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold opacity-0 transition-all duration-500 group-hover:opacity-100">
                    View Collection <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageWrap>
  );
}

export function CollectionDetailExperiencePage({ slug }: { slug: string }) {
  const collection = collections.find((item) => item.slug === slug) ?? collections[0];

  return (
    <PageWrap>
      <EditorialHero
        eyebrow={collection.mood}
        title={collection.title}
        copy={collection.narrative}
        image={collection.image}
      />
      <section className="section-shell bg-[linear-gradient(180deg,#0A0A0A,#3D0010)]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr]">
          <Reveal>
            <h2 className="display-title text-5xl leading-tight text-pearl md:text-7xl">Made For The Moment Before Arrival</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lg leading-9 text-pearl/[0.70]">{collection.detail}</p>
            <div className="mt-8">
              <GoldLink href="/private-consultation">Request A Private Viewing</GoldLink>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrap>
  );
}

export function BespokeExperiencePage() {
  return (
    <PageWrap>
      <EditorialHero
        eyebrow="Cinematic Tailoring Journey"
        title="Craftsmanship, Unfolding In Six Movements"
        copy="A bespoke garment is not produced. It is gradually clarified through conversation, measurement, cloth, handwork, inspection, and delivery."
        image={imageSet.atelier}
      />
      <section className="bg-obsidian">
        {tailoringSteps.map((step, index) => (
          <section key={step.title} className="relative min-h-[88svh] overflow-hidden px-5 py-24 sm:px-8 lg:px-10">
            <Image src={index % 2 === 0 ? imageSet.atelier : imageSet.fabric} alt={step.title} fill sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,0.94),rgba(61,0,16,0.74),rgba(10,10,10,0.54))]" />
            <div className="mx-auto flex min-h-[calc(88svh-12rem)] max-w-7xl items-center">
              <Reveal className="max-w-2xl">
                <p className="display-title gold-foil text-8xl">{step.step}</p>
                <div className="gold-rule mt-4 w-24 opacity-70" />
                <h2 className="mt-5 display-title text-6xl text-pearl">{step.title}</h2>
                <p className="mt-6 text-lg leading-9 text-pearl/[0.72]">{step.description}</p>
              </Reveal>
            </div>
          </section>
        ))}
      </section>
    </PageWrap>
  );
}

export function MembershipExperiencePage() {
  return (
    <PageWrap>
      <EditorialHero
        eyebrow="Private Members House"
        title="Access Is The Luxury"
        copy="Membership is presented as a service privilege, not a price card. Imperial Black remains private, scarce, and intentionally difficult to obtain."
        image={imageSet.lifestyle}
      />
      <section className="section-shell bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
          {memberships.map((tier, index) => {
            const isBlack = tier.name === "Imperial Black";
            return (
              <Reveal key={tier.name} delay={index * 0.08}>
                <div className={`hover-lift gold-corners relative min-h-[560px] overflow-hidden border p-8 hover:-translate-y-2 ${isBlack ? "border-gold/[0.72] bg-[linear-gradient(145deg,#0A0A0A,#3D0010_45%,#6B0018)] shadow-gold lg:scale-[1.03]" : "border-gold/[0.18] bg-[linear-gradient(145deg,rgba(107,0,24,0.28),rgba(255,255,255,0.025))] hover:border-gold/[0.5]"}`}>
                  {isBlack ? (
                    <span className="absolute right-0 top-7 bg-gold-foil px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.25em] text-[#2a0009]">
                      Invitation Only
                    </span>
                  ) : null}
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.3em] text-gold">{tier.price}</p>
                    {isBlack ? <LockKeyhole className="text-gold" /> : <Gem className="text-champagne/[0.72]" />}
                  </div>
                  <h2 className={`mt-12 display-title text-5xl ${isBlack ? "gold-foil" : "text-pearl"}`}>{tier.name}</h2>
                  <p className="mt-6 text-sm leading-7 text-pearl/[0.68]">{tier.description}</p>
                  <div className="gold-rule mt-8 opacity-50" />
                  <div className="mt-8 space-y-4">
                    {tier.benefits.map((benefit) => (
                      <p key={benefit} className="border-l border-gold/[0.54] pl-4 text-sm text-pearl/[0.74]">{benefit}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageWrap>
  );
}

export function JournalExperiencePage() {
  return (
    <PageWrap>
      <EditorialHero
        eyebrow="House Journal"
        title="Notes From The Private Atelier"
        copy="A luxury publication on fabric, craftsmanship, heritage, VIP fittings, and the etiquette of the house."
        image={imageSet.fabric}
      />
      <section className="section-shell bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          {journalEntries.map((entry, index) => (
            <Reveal key={entry.title} delay={index * 0.07} className={index === 0 ? "lg:row-span-2" : ""}>
              <article className="group hover-lift gold-corners relative min-h-[420px] overflow-hidden border border-gold/[0.18] image-vignette hover:-translate-y-1 hover:border-gold/[0.54] hover:shadow-gold">
                <Image src={entry.image} alt={entry.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(61,0,16,0.08),rgba(10,10,10,0.9))]" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold">{entry.category}</p>
                  <h2 className="mt-3 display-title text-4xl text-pearl">{entry.title}</h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-pearl/[0.68]">{entry.excerpt}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PageWrap>
  );
}

export function PrivateConsultationExperiencePage() {
  return (
    <PageWrap>
      <EditorialHero
        eyebrow="Private Consultation"
        title="Request Access To The Fitting Room"
        copy="This is not a contact form. It is the beginning of a private appointment prepared around occasion, wardrobe intent, and the standard of service required."
        image={imageSet.lifestyle}
      />
      <section className="section-shell bg-[linear-gradient(180deg,#0A0A0A,#3D0010)]">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="display-title text-5xl leading-tight text-pearl md:text-7xl">A House Appointment Is Prepared Before You Arrive</h2>
            <p className="mt-7 text-lg leading-9 text-pearl/[0.70]">
              The atelier reviews intent, garment count, fabric direction, and the privacy level required before confirming the appointment.
            </p>
          </Reveal>
          <Reveal delay={0.12} direction="left">
            <div className="luxury-frame p-7">
              {[
                ["1", "Select the purpose", "Ceremony, executive wardrobe, seasonal refresh, or membership review."],
                ["2", "Prepare the room", "Advisor, fabrics, measurement record, and tailoring calendar are arranged in advance."],
                ["3", "Confirm private access", "The house responds through your preferred private channel."]
              ].map(([number, title, copy]) => (
                <div key={title} className="border-b border-gold/[0.14] py-6 first:pt-0 last:border-b-0 last:pb-0">
                  <p className="text-sm text-gold">{number}</p>
                  <h3 className="mt-2 font-display text-3xl text-pearl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-pearl/[0.66]">{copy}</p>
                </div>
              ))}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <GoldLink href="tel:+96890000000">Call Private Atelier</GoldLink>
                <GhostLink href="https://wa.me/96890000000">Request Via WhatsApp</GhostLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrap>
  );
}
