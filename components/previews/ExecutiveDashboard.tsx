"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Brain, Crown, LineChart, PieChart, Shirt, Users } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { dashboardMetrics } from "@/lib/data";

function MetricTile({
  label,
  value,
  change
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="border border-white/[0.12] bg-white/[0.035] p-5"
    >
      <p className="text-sm text-pearl/[0.55]">{label}</p>
      <p className="mt-4 font-display text-4xl text-pearl">{value}</p>
      <p className="mt-3 text-sm text-gold">{change} vs last month</p>
    </motion.div>
  );
}

function Panel({
  title,
  icon: Icon,
  children
}: {
  title: string;
  icon: typeof LineChart;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="border border-white/[0.12] bg-white/[0.03] p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl text-pearl">{title}</h2>
          <Icon className="text-gold" size={24} strokeWidth={1.6} />
        </div>
        {children}
      </section>
    </Reveal>
  );
}

export function ExecutiveDashboard() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#3D0010,#0A0A0A)] px-5 py-6 text-pearl sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/[0.10] pb-6 md:flex-row md:items-center">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-gold">
              <ArrowLeft size={16} />
              Back to Imperial Dishdasha
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 display-title text-5xl text-pearl md:text-7xl"
            >
              Executive Dashboard Preview
            </motion.h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-pearl/[0.64]">
              A private command room for revenue, customer behavior, membership performance, production velocity, and AI-led management insight.
            </p>
          </div>
          <div className="border border-gold/[0.35] bg-gold/[0.10] p-5 text-sm text-champagne">
            Owner demo / Realistic data / Hidden route
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {dashboardMetrics.revenue.map((metric) => (
            <MetricTile key={metric.label} {...metric} />
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Panel title="Revenue Analytics" icon={LineChart}>
            <div className="space-y-5">
              {dashboardMetrics.branches.map((branch) => (
                <div key={branch.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-pearl/[0.70]">{branch.label}</span>
                    <span className="text-gold">{branch.value}%</span>
                  </div>
                  <div className="h-3 bg-white/[0.08]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${branch.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-gold"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Customer Analytics" icon={Users}>
            <div className="grid gap-3">
              {dashboardMetrics.customers.map((item) => (
                <div key={item.label} className="flex items-center justify-between border border-white/[0.10] p-4">
                  <div>
                    <p className="text-sm text-pearl/[0.55]">{item.label}</p>
                    <p className="mt-2 font-display text-3xl text-pearl">{item.value}</p>
                  </div>
                  <span className="text-gold">{item.change}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <Panel title="Membership Analytics" icon={Crown}>
            <div className="space-y-4">
              {dashboardMetrics.membership.map((tier, index) => (
                <div key={tier.label} className="flex items-end justify-between border-b border-white/[0.10] pb-3">
                  <span className="text-pearl/[0.70]">{tier.label}</span>
                  <span className={`font-display text-4xl ${index === 2 ? "text-gold" : "text-pearl"}`}>
                    {tier.value}
                  </span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Production Analytics" icon={Shirt}>
            <div className="space-y-4">
              {dashboardMetrics.production.map((item) => (
                <div key={item.label} className="border border-white/[0.10] bg-obsidian/[0.42] p-4">
                  <p className="text-sm text-pearl/[0.55]">{item.label}</p>
                  <div className="mt-3 flex items-end justify-between">
                    <p className="font-display text-3xl text-pearl">{item.value}</p>
                    <p className="text-sm text-gold">{item.change}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="AI Insights" icon={Brain}>
            <div className="space-y-3">
              {dashboardMetrics.aiInsights.map((insight, index) => (
                <motion.p
                  key={insight}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="border-l border-gold/[0.60] bg-gold/[0.08] p-4 text-sm leading-7 text-pearl/[0.74]"
                >
                  {insight}
                </motion.p>
              ))}
            </div>
          </Panel>
        </div>

        <Reveal className="mt-5">
          <section className="border border-white/[0.12] bg-white/[0.03] p-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl text-pearl">Branch Performance</h2>
              <PieChart className="text-gold" size={24} strokeWidth={1.6} />
            </div>
            <div className="grid gap-3 md:grid-cols-4">
              {dashboardMetrics.branches.map((branch) => (
                <div key={branch.label} className="border border-white/[0.10] p-5 text-center">
                  <p className="font-display text-5xl text-gold">{branch.value}%</p>
                  <p className="mt-3 text-sm text-pearl/[0.62]">{branch.label}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
