import { PageHero } from "../components/PageHero";

const SECTIONS = [
  {
    title: "Overview",
    body: "This Privacy Policy is a template placeholder for Running Django Events. Replace this text with the final, legally reviewed policy before launch.",
  },
  {
    title: "Data We Collect",
    body: "When you submit the project enquiry form we collect your name, company, email, phone number, event type and project description — solely to respond to your enquiry.",
  },
  {
    title: "How We Use It",
    body: "Enquiry details are used only to communicate with you about your project. We do not sell or share your information with third parties for marketing.",
  },
  {
    title: "Storage & Security",
    body: "Enquiry data is stored securely in our project database and retained only as long as needed to service your request.",
  },
  {
    title: "Contact",
    body: "For any privacy questions, contact hello@runningdjango.events.",
  },
];

export default function Privacy() {
  return (
    <>
      <PageHero
        testId="privacy-hero"
        overline="Legal"
        lines={[{ text: "PRIVACY" }, { text: "POLICY", cls: "text-outline" }]}
        desc="Last updated: 2026. Placeholder policy — replace with legally reviewed copy before launch."
      />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-20" data-testid="privacy-content">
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
