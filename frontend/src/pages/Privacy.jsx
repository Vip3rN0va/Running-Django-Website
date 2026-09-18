import { PageHero } from "../components/PageHero";
import { COMPANY } from "../data/content";

const SECTIONS = [
  {
    title: "Information We Collect",
    body: "When you contact us, request a consultation, or submit a project enquiry, we may collect:",
    list: [
      "Name and company name",
      "Phone number and email address",
      "Event details, date and location",
      "Project requirements",
      "Budget or quotation information",
      "Design preferences",
      "Other information voluntarily provided by you",
    ],
    tail: "You may also provide project materials such as logos, photographs, videos, artwork, floor plans, brand guidelines, and other files.",
  },
  {
    title: "How We Use Your Information",
    body: "We may use your information to:",
    list: [
      "Respond to enquiries and contact you regarding your project",
      "Prepare quotations and proposals",
      "Understand your event requirements and deliver our services",
      "Coordinate project activities",
      "Improve our website and services",
      "Maintain business records",
      "Communicate important project information",
    ],
    tail: "We do not use your information for unrelated purposes without an appropriate legal basis or consent where required.",
  },
  {
    title: "Project & Client Information",
    body: "Information and materials provided to us for a project will be used primarily to deliver the requested services. We take reasonable steps to protect confidential project information. Separate confidentiality or non-disclosure agreements may apply to specific projects.",
  },
  {
    title: "Sharing Information",
    body: "We may share relevant information with trusted third parties when necessary to deliver our services, including:",
    list: [
      "Event vendors and production partners",
      "Fabricators and printers",
      "Technology and hosting providers",
      "Professional service providers",
    ],
    tail: "We do not sell your personal information as a business practice. We may disclose information where required by applicable law or legal process.",
  },
  {
    title: "Cookies & Website Analytics",
    body: "Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour, and improve our services. You can manage or disable cookies through your browser settings, although some website features may be affected.",
  },
  {
    title: "Third-Party Websites",
    body: "Our website may contain links to social media platforms and other third-party websites. Running Django does not control the privacy practices or content of these external websites. Their own privacy policies apply when you visit them.",
  },
  {
    title: "Data Security",
    body: "We use reasonable technical and organizational measures to protect information from unauthorized access, misuse, alteration, or disclosure. However, no online system can be guaranteed to be completely secure.",
  },
  {
    title: "Data Retention",
    body: "We may retain client and enquiry information for as long as reasonably necessary for providing services, maintaining project records, business administration, financial and legal requirements, and resolving disputes.",
  },
  {
    title: "Your Privacy Rights",
    body: "Depending on applicable law, you may request access to, correction of, or deletion of your personal information, or ask questions about how your information is being used. To make a request, contact us using the details below.",
  },
  {
    title: "Children's Privacy",
    body: "Our website is not intentionally directed toward children, and we do not knowingly collect children's personal information for unrelated purposes.",
  },
  {
    title: "Policy Updates",
    body: "We may update this Privacy Policy from time to time. Any updated version will be published on this page with a revised \"Last Updated\" date.",
  },
];

export default function Privacy() {
  return (
    <>
      <PageHero
        testId="privacy-hero"
        overline="Legal — Last Updated 2026"
        lines={[{ text: "PRIVACY" }, { text: "POLICY", cls: "text-outline" }]}
        desc={`${COMPANY.brandName} respects your privacy and is committed to protecting the information you provide through our website and services.`}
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
              {s.list && (
                <ul className="mt-4 space-y-2">
                  {s.list.map((li) => (
                    <li key={li} className="flex items-start gap-3 text-sm leading-relaxed text-white/55">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E50914]" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
              {s.tail && <p className="mt-4 text-sm leading-relaxed text-white/55">{s.tail}</p>}
            </div>
          ))}

          <div className="border border-[#E50914]/30 bg-[#121215] p-7 sm:p-8" data-testid="privacy-contact">
            <div className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">12 — Contact Us</div>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-tight text-white">
              For privacy-related questions or requests
            </h2>
            <div className="mt-5 space-y-2 font-mono-x text-xs uppercase leading-relaxed tracking-[0.15em] text-white/60">
              <div className="text-white">{COMPANY.legalName}</div>
              <div>{COMPANY.address}</div>
              <div>{COMPANY.email}</div>
              <div>{COMPANY.phone}</div>
              <div>{COMPANY.website}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
