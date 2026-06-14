"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarDays, Gem, MessageCircle, Send, Shirt, X } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    label: "Tailoring Prices",
    icon: Shirt,
    answer:
      "Imperial pieces are quoted after fabric and finish selection. Signature garments begin with premium cotton options, while Royal and VIP pieces are priced through private consultation."
  },
  {
    label: "Appointment Booking",
    icon: CalendarDays,
    answer:
      "Private consultations are available at the atelier, selected hotels, or through concierge home visits for Gold Prestige and Imperial Black members."
  },
  {
    label: "Membership Benefits",
    icon: Gem,
    answer:
      "Membership unlocks priority service, personal advisory, private appointments, VIP access, concierge support, and rare fabric previews based on tier."
  },
  {
    label: "Collection Information",
    icon: MessageCircle,
    answer:
      "The Royal, Executive, Signature, Heritage, and Imperial VIP collections are designed around occasion, service level, and fabric rarity."
  }
];

export function LuxuryAssistant() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState(questions[1].answer);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center border border-gold/[0.60] bg-obsidian text-gold shadow-gold transition hover:scale-105 hover:bg-gold-foil hover:text-obsidian"
        aria-label="Open Imperial Concierge"
        title="Imperial Concierge"
      >
        <Bot size={23} strokeWidth={1.7} />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-5 z-50 w-[min(calc(100vw-2.5rem),390px)] border border-gold/[0.30] bg-imperial/[0.96] shadow-deep-lift backdrop-blur-xl"
          >
            <div className="border-b border-white/[0.10] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow !text-[0.6rem]">Imperial Concierge</p>
                  <h2 className="mt-2 font-display text-2xl text-pearl">How may we prepare your visit?</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-9 w-9 items-center justify-center border border-white/[0.15] text-pearl/[0.70] transition hover:text-gold"
                  aria-label="Close Imperial Concierge"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-2">
                {questions.map((question) => {
                  const Icon = question.icon;
                  return (
                    <button
                      key={question.label}
                      type="button"
                      onClick={() => setAnswer(question.answer)}
                      className="flex min-h-20 flex-col justify-between border border-white/[0.10] bg-white/[0.03] p-3 text-left text-sm text-pearl transition hover:border-gold/[0.45] hover:bg-gold/[0.10]"
                    >
                      <Icon size={18} className="text-gold" />
                      <span>{question.label}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={answer}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-white/[0.10] bg-obsidian/[0.56] p-4 text-sm leading-7 text-pearl/[0.72]"
              >
                {answer}
              </motion.div>

              <div className="flex items-center border border-white/[0.10] bg-white/[0.03]">
                <input
                  aria-label="Ask the Imperial Concierge"
                  placeholder="Ask about fabrics, fittings, or VIP access"
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-pearl outline-none placeholder:text-pearl/[0.35]"
                />
                <button
                  type="button"
                  className="flex h-12 w-12 items-center justify-center bg-gold text-obsidian"
                  aria-label="Send message"
                  title="Send"
                >
                  <Send size={17} />
                </button>
              </div>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
