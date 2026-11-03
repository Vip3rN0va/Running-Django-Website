import axios from "axios";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Loader2, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CONTACT, CTA, EVENT_TYPES } from "../data/content";
import { Magnetic } from "./Magnetic";
import { SocialRow } from "./SocialIcons";

const INITIAL = { name: "", company: "", email: "", event_type: "", message: "" };

const lineVar = (delay) => ({
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] } },
});

export const Contact = () => {
  const [form, setForm] = useState(INITIAL);
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/enquiries`, form);
      toast.success("Transmission received.", {
        description: "Our producers will reach out within 24 hours.",
      });
      setForm(INITIAL);
    } catch {
      toast.error("Signal lost.", {
        description: "Please try again — or email us directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-10 sm:py-36 lg:px-16" data-testid="contact-section">
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[480px] w-[480px] rounded-full bg-[#E50914]/10 blur-[160px]" />

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <div className="mb-6 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> Contact — No Brief Too Wild
          </div>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="font-display text-[11vw] font-semibold uppercase leading-[0.95] tracking-tight sm:text-[5.5vw]"
          >
            {["LET'S BUILD", "SOMETHING PEOPLE", "WILL REMEMBER."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  variants={lineVar(i * 0.13)}
                  className={`block ${i === 2 ? "text-[#E50914]" : i === 1 ? "text-outline" : "text-[#F4F4F6]"}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 space-y-4"
          >
            <a
              data-testid="contact-email-link"
              data-hover
              href={`mailto:${CONTACT.email}`}
              className="group flex items-center gap-3 font-display text-xl text-white transition-colors hover:text-[#E50914] sm:text-2xl"
            >
              {CONTACT.email}
              <ArrowUpRight size={20} className="text-[#E50914] transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-white/45">{CONTACT.phone}</div>

            <div className="grid max-w-md grid-cols-2 gap-3 pt-2" data-testid="contact-locations">
              {CONTACT.locations.map((loc) => {
                const inner = (
                  <>
                    <MapPin size={12} className="shrink-0 text-[#E50914]" />
                    <span className="font-mono-x text-[10px] uppercase tracking-[0.2em] text-white/60">{loc.name}</span>
                  </>
                );
                return loc.url ? (
                  <a
                    key={loc.name}
                    data-testid={`location-link-${loc.name.split(",")[0].toLowerCase()}`}
                    data-hover
                    href={loc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-[#E50914]/70 hover:bg-[#E50914]/[0.06]"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={loc.name}
                    className="flex items-center gap-2.5 border border-white/[0.08] bg-white/[0.02] px-4 py-3"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>

            <SocialRow className="pt-4" />
          </motion.div>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="border border-white/[0.08] bg-[#121215]/80 p-6 backdrop-blur-xl sm:p-10"
          data-testid="contact-form"
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">
              Project Brief — 60 Seconds
            </span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E50914]" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <input data-testid="contact-name-input" required placeholder="Name *" value={form.name} onChange={set("name")} className="field" />
            <input data-testid="contact-company-input" placeholder="Company" value={form.company} onChange={set("company")} className="field" />
            <div className="sm:col-span-2">
              <input data-testid="contact-email-input" required type="email" placeholder="Email *" value={form.email} onChange={set("email")} className="field" />
            </div>
          </div>

          <div className="relative mt-5">
            <select
              data-testid="contact-event-type-select"
              required
              value={form.event_type}
              onChange={set("event_type")}
              className={`field pr-10 ${form.event_type ? "text-white" : "text-white/25"}`}
            >
              <option value="" disabled>Event Type *</option>
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40" />
          </div>

          <textarea
            data-testid="contact-message-input"
            rows={5}
            placeholder="Tell us about your project — the dream version."
            value={form.message}
            onChange={set("message")}
            className="field mt-5 resize-none"
          />

          <Magnetic className="mt-8 w-full">
            <button
              data-testid="contact-submit-button"
              data-hover
              type="submit"
              disabled={sending}
              className="group flex w-full items-center justify-center gap-3 bg-[#E50914] px-8 py-4 font-mono-x text-xs font-bold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:bg-[#ff1f2b] disabled:opacity-60"
            >
              {sending ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Transmitting
                </>
              ) : (
                <>
                  {CTA.consult}
                  <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
                </>
              )}
            </button>
          </Magnetic>
        </motion.form>
      </div>
    </section>
  );
};
