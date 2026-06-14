"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Crown,
  Gem,
  LockKeyhole,
  PenLine,
  Scissors,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { LuxuryAssistant } from "@/components/ai/LuxuryAssistant";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { LuxuryNav } from "@/components/navigation/LuxuryNav";
import {
  consultationHighlights,
  consultationTimeline,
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
      <Image src={image} alt={title} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_18%,rgba(212,175,55,0.13),transparent_24rem),linear-gradient(90deg,rgba(61,0,16,0.97)_0%,rgba(61,0,16,0.78)_38%,rgba(10,10,10,0.42)_72%,rgba(10,10,10,0.78)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(180deg,rgba(61,0,16,0),rgba(10,10,10,0.98))]" />

      <div
        className={`mx-auto flex min-h-[calc(92svh-10rem)] max-w-7xl ${
          align === "center" ? "items-center justify-center text-center" : "items-end"
        }`}
      >
        <Reveal className="max-w-5xl">
          <p className="mb-5 text-sm uppercase text-gold">{eyebrow}</p>
          <h1 className="display-title text-6xl leading-none text-pearl sm:text-7xl lg:text-8xl">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-pearl/[0.74] md:text-xl">{copy}</p>
        </Reveal>
      </div>
    </section>
  );
}

function GoldLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-[52px] items-center justify-center gap-3 border border-gold/[0.76] bg-gold px-6 text-sm font-semibold text-obsidian shadow-gold transition hover:bg-champagne"
    >
      {children}
      <ArrowRight size={17} className="transition group-hover:translate-x-1" />
    </Link>
  );
}

function GhostLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-[52px] items-center justify-center gap-3 border border-gold/[0.30] bg-white/[0.035] px-6 text-sm font-semibold text-pearl transition hover:border-gold/[0.70] hover:text-champagne"
    >
      {children}
      <ArrowRight size={17} className="transition group-hover:translate-x-1" />
    </Link>
  );
}

export function LuxuryHomePage() {
  return (
    <PageWrap>
      <section className="noise-layer relative isolate min-h-[calc(100svh-34px)] overflow-hidden px-5 pb-12 pt-28 sm:px-8 lg:px-10">
        <Image src={imageSet.hero} alt="Imperial Dishdasha private luxury house" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_28%,rgba(212,175,55,0.14),transparent_23rem),linear-gradient(90deg,rgba(61,0,16,0.98)_0%,rgba(61,0,16,0.74)_36%,rgba(10,10,10,0.2)_72%,rgba(10,10,10,0.8)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(180deg,rgba(61,0,16,0),rgba(10,10,10,0.98))]" />

        <div className="mx-auto grid min-h-[calc(100svh-12rem)] max-w-7xl items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
          <Reveal className="pb-4">
            <p className="mb-5 text-sm uppercase text-gold">Imperial Dishdasha / Private Omani House</p>
            <h1 className="display-title max-w-4xl text-6xl leading-none text-pearl sm:text-7xl lg:text-8xl">
              Bespoke Presence For Men Who Do Not Need To Announce It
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
            <div className="luxury-frame p-6">
              <p className="text-sm text-gold">House Standard</p>
              <p className="mt-5 font-display text-4xl leading-tight text-pearl">
                Every garment begins as a private appointment, not a transaction.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            ["The Story", "Omani heritage, private service, and house discipline.", "/story"],
            ["The Collections", "Five expressions of refined dishdasha presence.", "/collections"],
            ["The Appointment", "A request for access to the private fitting room.", "/private-consultation"]
          ].map(([title, copy, href], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <Link href={href} className="group block min-h-[310px] border border-gold/[0.18] bg-[linear-gradient(145deg,rgba(107,0,24,0.24),rgba(255,255,255,0.025))] p-7 transition hover:border-gold/[0.58] hover:shadow-gold">
                <p className="text-sm text-gold">0{index + 1}</p>
                <h2 className="mt-10 display-title text-5xl text-pearl">{title}</h2>
                <p className="mt-6 text-sm leading-7 text-pearl/[0.66]">{copy}</p>
                <ArrowRight className="mt-10 text-gold transition group-hover:translate-x-2" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell bg-[linear-gradient(180deg,#0A0A0A,#3D0010)]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <Reveal>
            <p className="mb-5 text-sm uppercase text-gold">Desired, Not Displayed</p>
            <h2 className="display-title text-5xl leading-tight text-pearl md:text-7xl">A House Built Around Access</h2>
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
              <Link href={`/collections/${collection.slug}`} className="group relative block min-h-[650px] overflow-hidden border border-gold/[0.18] image-vignette transition duration-500 hover:-translate-y-1 hover:border-gold/[0.58] hover:shadow-gold">
                <Image src={collection.image} alt={collection.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-[1200ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(212,175,55,0.18),transparent_18rem),linear-gradient(180deg,rgba(61,0,16,0.10),rgba(10,10,10,0.95))]" />
                <div className="absolute inset-x-6 top-6 flex items-center justify-between border-b border-gold/[0.22] pb-4">
                  <span className="text-xs uppercase text-gold">0{index + 1}</span>
                  <span className="max-w-[66%] text-right text-[0.62rem] uppercase text-champagne/[0.72]">{collection.mood}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                  <h2 className="display-title text-5xl text-pearl transition group-hover:text-champagne">{collection.title}</h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-pearl/[0.70]">{collection.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {collection.fabricHighlights.map((fabric) => (
                      <span key={fabric} className="border border-gold/[0.24] bg-white/[0.035] px-3 py-2 text-[0.62rem] uppercase text-champagne/[0.82]">
                        {fabric}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 grid gap-3 border-t border-gold/[0.18] pt-6 sm:grid-cols-2">
                    {collection.specifications.slice(0, 2).map((specification) => (
                      <span key={specification} className="text-xs leading-5 text-pearl/[0.62]">
                        {specification}
                      </span>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 text-xs uppercase text-gold opacity-0 transition duration-500 group-hover:opacity-100">
                    View Private Story <ArrowRight size={15} />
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
      <section className="section-shell bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="luxury-frame p-8">
              <p className="mb-5 text-sm uppercase text-gold">Collection Story</p>
              <p className="font-display text-4xl leading-tight text-pearl">{collection.story}</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.08}>
              <div className="min-h-full border border-gold/[0.18] bg-white/[0.025] p-7">
                <Sparkles className="text-gold" />
                <h3 className="mt-5 font-display text-3xl text-pearl">Fabric Highlights</h3>
                <div className="mt-6 space-y-3">
                  {collection.fabricHighlights.map((fabric) => (
                    <p key={fabric} className="border-l border-gold/[0.5] pl-4 text-sm text-pearl/[0.70]">{fabric}</p>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="min-h-full border border-gold/[0.18] bg-[linear-gradient(145deg,rgba(107,0,24,0.28),rgba(255,255,255,0.025))] p-7">
                <ShieldCheck className="text-gold" />
                <h3 className="mt-5 font-display text-3xl text-pearl">Luxury Specifications</h3>
                <div className="mt-6 space-y-3">
                  {collection.specifications.map((specification) => (
                    <p key={specification} className="border-l border-gold/[0.5] pl-4 text-sm text-pearl/[0.70]">{specification}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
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
                <p className="display-title text-8xl text-gold">{step.step}</p>
                <h2 className="mt-4 display-title text-6xl text-pearl">{step.title}</h2>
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
        <div className="mx-auto grid max-w-7xl items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {memberships.map((tier, index) => {
            const isFeatured = tier.name === "Royal Elite" || tier.name === "Diamond";
            return (
              <Reveal key={tier.name} delay={index * 0.08} className="h-full">
                <div className="group relative h-full">
                  <div className="pointer-events-none absolute -inset-5 z-0 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_50%_42%,rgba(243,215,122,0.34),rgba(212,175,55,0.18)_28%,rgba(107,0,24,0.34)_55%,transparent_76%)]" />
                  </div>
                  <div className="pointer-events-none absolute -inset-2 z-0 opacity-0 transition duration-500 group-hover:opacity-100">
                    <div className="h-full w-full border border-gold/[0.20] bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.16),transparent_64%)]" />
                  </div>
                  <div className={`relative z-[1] min-h-[590px] overflow-hidden border p-7 transition duration-500 group-hover:-translate-y-2 group-hover:scale-[1.025] group-hover:shadow-gold ${isFeatured ? "border-gold/[0.62] bg-[radial-gradient(circle_at_80%_0%,rgba(212,175,55,0.18),transparent_16rem),linear-gradient(145deg,#0A0A0A,#3D0010_45%,#6B0018)]" : "border-gold/[0.18] bg-[linear-gradient(145deg,rgba(107,0,24,0.28),rgba(255,255,255,0.025))] group-hover:border-gold/[0.50]"}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase text-gold">{tier.badge}</p>
                    {isFeatured ? <LockKeyhole className="text-gold" /> : <Gem className="text-champagne/[0.72]" />}
                  </div>
                  <h2 className={`mt-10 display-title text-5xl ${isFeatured ? "text-champagne" : "text-pearl"}`}>{tier.name}</h2>
                  <p className="mt-4 font-display text-3xl text-gold">{tier.price}</p>
                  <p className="mt-6 text-sm leading-7 text-pearl/[0.68]">{tier.description}</p>
                  <div className="mt-8 h-px bg-gradient-to-r from-transparent via-gold/[0.48] to-transparent" />
                  <div className="mt-8 space-y-4">
                    {tier.benefits.map((benefit) => (
                      <p key={benefit} className="border-l border-gold/[0.54] pl-4 text-sm text-pearl/[0.74]">{benefit}</p>
                    ))}
                  </div>
                  <div className="absolute bottom-7 left-7 right-7">
                    <GhostLink href="/private-consultation">Request Membership</GhostLink>
                  </div>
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
              <article className="group relative min-h-[420px] overflow-hidden border border-gold/[0.18] image-vignette transition hover:border-gold/[0.54]">
                <Image src={entry.image} alt={entry.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(61,0,16,0.08),rgba(10,10,10,0.9))]" />
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="text-sm text-gold">{entry.category}</p>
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
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <Reveal>
            <div className="luxury-frame p-8">
              <CalendarDays className="text-gold" />
              <h2 className="mt-8 display-title text-5xl leading-tight text-pearl md:text-6xl">A House Appointment Is Prepared Before You Arrive</h2>
              <p className="mt-7 text-lg leading-9 text-pearl/[0.70]">
                The atelier reviews intent, garment count, fabric direction, and the privacy level required before confirming the appointment.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {consultationHighlights.map((item) => (
                  <p key={item} className="border border-gold/[0.18] bg-white/[0.035] px-4 py-3 text-xs uppercase text-champagne/[0.76]">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12} direction="left">
            <div className="border border-gold/[0.18] bg-[radial-gradient(circle_at_85%_8%,rgba(212,175,55,0.14),transparent_14rem),linear-gradient(145deg,rgba(107,0,24,0.34),rgba(255,255,255,0.026))] p-7">
              {consultationTimeline.map(({ number, title, description }) => (
                <div key={title} className="border-b border-gold/[0.14] py-6 first:pt-0 last:border-b-0 last:pb-0">
                  <p className="font-display text-4xl text-gold">{number}</p>
                  <h3 className="mt-2 font-display text-3xl text-pearl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-pearl/[0.66]">{description}</p>
                </div>
              ))}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <GoldLink href="tel:+96890000000">Call Concierge</GoldLink>
                <GhostLink href="https://wa.me/96890000000">Request Via WhatsApp</GhostLink>
              </div>
              <p className="mt-5 flex items-center gap-3 text-xs uppercase text-pearl/[0.52]">
                <PenLine size={15} className="text-gold" />
                Placeholder WhatsApp route ready for production number handoff
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrap>
  );
}
