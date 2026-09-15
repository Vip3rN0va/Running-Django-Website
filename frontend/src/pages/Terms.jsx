import { PageHero } from "../components/PageHero";

const SECTIONS = [
  {
    title: "Services",
    body: "These Terms & Conditions are a template placeholder for Running Django Events. Replace this text with the final, legally reviewed terms before launch.",
  },
  {
    title: "Quotes & Proposals",
    body: "All concepts, renders and proposals shared before a signed agreement remain the intellectual property of Running Django Events and may not be reused without written consent.",
  },
  {
    title: "Intellectual Property",
    body: "Final deliverables transfer to the client upon full payment, as defined in the individual project agreement.",
  },
  {
    title: "Liability",
    body: "Timelines and deliverables are governed by the individual project agreement. Placeholder text — replace with legally reviewed terms.",
  },
  {
    title: "Contact",
    body: "For any questions regarding these terms, contact hello@runningdjango.events.",
  },
];

export default function Terms() {
  return (
    <>
      <PageHero
        testId="terms-hero"
        overline="Legal"
        lines={[{ text: "TERMS &" }, { text: "CONDITIONS", cls: "text-outline" }]}
        desc="Last updated: 2026. Placeholder terms — replace with legally reviewed copy before launch."
      />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-20" data-testid="terms-content">
        <div className="space-y-10">
          {SECTIONS.map((s, i) => (
            <div key={s.title} className="border-t border-white/[0.08] pt-8">
              <div className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-tight text-white">
                {s.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/55">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
