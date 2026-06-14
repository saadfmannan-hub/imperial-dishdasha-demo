"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CalendarCheck, Crown, FileText, Ruler, Shirt, UserRound } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { crmProfile } from "@/lib/data";

export function CrmPreview() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#3D0010,#0A0A0A)] px-5 py-6 text-pearl sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gold">
          <ArrowLeft size={16} />
          Back to Imperial Dishdasha
        </Link>

        <div className="mt-7 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal direction="right">
            <section className="border border-gold/[0.30] bg-[linear-gradient(145deg,rgba(212,175,55,0.14),rgba(255,255,255,0.025))] p-7">
              <div className="flex h-16 w-16 items-center justify-center border border-gold/[0.60] text-gold">
                <UserRound size={28} strokeWidth={1.6} />
              </div>
              <h1 className="mt-8 display-title text-5xl text-pearl md:text-6xl">CRM Preview</h1>
              <p className="mt-5 text-base leading-8 text-pearl/[0.66]">
                A luxury client profile designed for repeat tailoring, saved measurements, VIP service, order continuity, and advisor-led wardrobe planning.
              </p>

              <div className="mt-9 border-t border-white/[0.12] pt-6">
                <p className="text-sm text-gold">Customer Profile</p>
                <h2 className="mt-2 font-display text-4xl text-pearl">{crmProfile.name}</h2>
                <p className="mt-2 text-sm text-pearl/[0.60]">{crmProfile.mobile}</p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="border border-white/[0.10] p-4">
                  <Crown className="text-gold" size={20} />
                  <p className="mt-3 text-sm text-pearl/[0.55]">VIP Status</p>
                  <p className="mt-1 font-display text-2xl text-pearl">{crmProfile.tier}</p>
                </div>
                <div className="border border-white/[0.10] p-4">
                  <CalendarCheck className="text-gold" size={20} />
                  <p className="mt-3 text-sm text-pearl/[0.55]">Last Visit</p>
                  <p className="mt-1 font-display text-2xl text-pearl">{crmProfile.lastVisit}</p>
                </div>
              </div>
            </section>
          </Reveal>

          <div className="grid gap-5">
            <Reveal>
              <section className="border border-white/[0.12] bg-white/[0.03] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-display text-3xl text-pearl">Measurement Records</h2>
                  <Ruler className="text-gold" size={24} />
                </div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {crmProfile.measurements.map((item) => (
                    <motion.div
                      key={item.label}
                      whileHover={{ y: -4 }}
                      className="border border-white/[0.10] bg-obsidian/[0.44] p-4"
                    >
                      <p className="text-sm text-pearl/[0.55]">{item.label}</p>
                      <p className="mt-2 font-display text-3xl text-pearl">{item.value}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-2">
              <Reveal direction="right">
                <section className="border border-white/[0.12] bg-white/[0.03] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="font-display text-3xl text-pearl">Order History</h2>
                    <FileText className="text-gold" size={24} />
                  </div>
                  <div className="space-y-3">
                    {crmProfile.orders.map((order) => (
                      <div key={order.id} className="border border-white/[0.10] p-4">
                        <div className="flex justify-between gap-4">
                          <p className="text-sm text-gold">{order.id}</p>
                          <p className="text-sm text-pearl/[0.55]">{order.value}</p>
                        </div>
                        <p className="mt-2 font-display text-2xl text-pearl">{order.collection}</p>
                        <p className="mt-2 text-sm text-pearl/[0.60]">{order.status}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              <Reveal direction="left">
                <section className="border border-white/[0.12] bg-white/[0.03] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="font-display text-3xl text-pearl">Fabric Preferences</h2>
                    <Shirt className="text-gold" size={24} />
                  </div>
                  <div className="space-y-3">
                    {crmProfile.preferences.map((preference) => (
                      <div key={preference} className="border-l border-gold/[0.60] bg-gold/[0.08] p-4 text-sm text-pearl/[0.74]">
                        {preference}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 border border-gold/[0.35] bg-gold/[0.10] p-5">
                    <p className="text-sm text-champagne">Advisor</p>
                    <p className="mt-2 font-display text-3xl text-pearl">{crmProfile.advisor}</p>
                  </div>
                </section>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
