"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Check, Crown, Gem, LockKeyhole, Sparkles } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { memberships } from "@/lib/data";

export function MembershipPreview() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#3D0010,#0A0A0A)] px-5 py-6 text-pearl sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gold">
          <ArrowLeft size={16} />
          Back to Imperial Dishdasha
        </Link>

        <header className="mt-8 grid gap-8 border-b border-white/[0.10] pb-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <p className="text-sm uppercase text-gold">Membership Portal Preview</p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 display-title text-5xl text-pearl md:text-7xl"
            >
              VIP Access, Styled Like A Private House
            </motion.h1>
          </div>
          <p className="text-base leading-8 text-pearl/[0.64]">
            A client-facing membership portal for Silver Elite, Gold Prestige, and Imperial Black clients, with elegant controls for service, appointments, benefits, and concierge access.
          </p>
        </header>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {memberships.map((tier, index) => {
            const isBlack = tier.name === "Imperial Black";
            return (
              <Reveal key={tier.name} delay={index * 0.08}>
                <motion.section
                  whileHover={{ y: -10 }}
                  className={`relative min-h-[500px] overflow-hidden border p-7 ${
                    isBlack
                      ? "border-gold/[0.70] bg-[linear-gradient(145deg,#0A0A0A,#3D0010_42%,#6B0018)] shadow-gold"
                      : "border-white/[0.12] bg-white/[0.035]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gold">{tier.price}</span>
                    {isBlack ? <LockKeyhole className="text-gold" /> : <Gem className="text-pearl/[0.58]" />}
                  </div>
                  <h2 className="mt-8 display-title text-5xl text-pearl">{tier.name}</h2>
                  <p className="mt-5 text-sm leading-7 text-pearl/[0.66]">{tier.description}</p>
                  <div className="my-8 h-px bg-white/[0.12]" />
                  <ul className="space-y-4">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-3 text-sm text-pearl/[0.76]">
                        <Check size={17} className="mt-0.5 shrink-0 text-gold" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  {isBlack ? (
                    <div className="absolute bottom-0 left-0 right-0 bg-gold p-5 text-obsidian">
                      <p className="font-display text-2xl">Private concierge active</p>
                    </div>
                  ) : null}
                </motion.section>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-5">
          <section className="grid gap-4 border border-white/[0.12] bg-white/[0.03] p-6 md:grid-cols-3">
            {[
              { label: "Priority Service", icon: Sparkles, copy: "Appointments, alterations, and production routes are ranked by membership tier." },
              { label: "Personal Advisor", icon: Crown, copy: "Each VIP record includes preferences, measurements, history, and wardrobe recommendations." },
              { label: "Concierge Support", icon: LockKeyhole, copy: "Imperial Black members can access private fittings, delivery, and after-hours support." }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="border border-white/[0.10] p-5">
                  <Icon className="text-gold" size={24} />
                  <h2 className="mt-5 font-display text-3xl text-pearl">{item.label}</h2>
                  <p className="mt-4 text-sm leading-7 text-pearl/[0.62]">{item.copy}</p>
                </div>
              );
            })}
          </section>
        </Reveal>
      </div>
    </main>
  );
}
