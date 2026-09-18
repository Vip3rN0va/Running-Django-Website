import { PageHero } from "../components/PageHero";
import { COMPANY } from "../data/content";

const SECTIONS = [
  {
    title: "Our Services",
    body: "Running Django Events provides creative and event-related services including event planning, creative concepts, stage design, 3D visualization, event branding, space planning, video production, event management, and related design and production services. The exact scope of each project will be defined in the applicable quotation, proposal, work order, or agreement.",
  },
  {
    title: "Project Enquiries",
    body: "Submitting an enquiry through our website does not automatically create a contract. Projects will begin after the scope, pricing, timeline, deliverables, and other applicable terms have been agreed upon by both parties.",
  },
  {
    title: "Pricing & Payment",
    body: "Project pricing is based on the agreed scope and requirements. Additional costs may apply when there are changes to the project, additional services, increased production requirements, third-party costs, transportation, venue requirements, or other expenses not included in the original quotation. Payment schedules will be communicated in the project quotation or agreement.",
  },
  {
    title: "Revisions & Approvals",
    body: "Designs, concepts, layouts, renders, videos, and other deliverables may include a defined number of revisions depending on the project scope. Changes requested after approval may result in additional charges or changes to the delivery timeline. Clients are responsible for reviewing and approving final designs and information before production or execution.",
  },
  {
    title: "Client Responsibilities",
    body: "Clients must provide accurate and timely information, content, logos, brand assets, measurements, approvals, venue details, and other materials required for the project. Delays caused by incomplete or late information may affect the project timeline.",
  },
  {
    title: "Third-Party Vendors",
    body: "Some projects may involve external vendors, fabricators, printers, venues, technicians, transportation providers, or other third parties. Their availability, pricing, policies, and performance may affect the project and are subject to their respective terms.",
  },
  {
    title: "Intellectual Property",
    body: "Creative concepts, designs, artwork, layouts, 3D visualizations, animations, and other original materials created by Running Django remain protected by applicable intellectual-property laws unless ownership is specifically transferred through a written agreement. Client-provided logos, trademarks, images, and other materials remain the property of their respective owners.",
  },
  {
    title: "Portfolio & Promotional Use",
    body: "Running Django may showcase completed projects, photographs, videos, designs, and visualizations in its portfolio, website, social media, presentations, and marketing materials unless otherwise agreed with the client. Confidential projects will be handled according to the applicable confidentiality agreement.",
  },
  {
    title: "Cancellation & Changes",
    body: "Cancellation, postponement, or major changes to a project may result in charges for work already completed, materials purchased, vendor commitments, bookings, and other non-refundable expenses. Specific cancellation terms may be defined in the individual project agreement.",
  },
  {
    title: "Delays & Unforeseen Circumstances",
    body: "Running Django will make reasonable efforts to meet agreed timelines. We are not responsible for delays caused by circumstances beyond our reasonable control, including severe weather, government restrictions, venue issues, transportation problems, technical failures, supplier delays, or other unforeseen circumstances.",
  },
  {
    title: "Website Content",
    body: "We make reasonable efforts to keep our website information accurate. Project information, images, services, and other content may change without notice.",
  },
  {
    title: "Privacy",
    body: "Information submitted through our website is handled according to our Privacy Policy.",
  },
  {
    title: "Changes to These Terms",
    body: "Running Django may update these Terms & Conditions when necessary. The latest version will always be published on this page.",
  },
];

export default function Terms() {
  return (
    <>
      <PageHero
        testId="terms-hero"
        overline="Legal — Last Updated 2026"
        lines={[{ text: "TERMS &" }, { text: "CONDITIONS", cls: "text-outline" }]}
        desc={`Welcome to ${COMPANY.brandName}. By accessing our website or engaging our services, you agree to the following Terms & Conditions.`}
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

          <div className="border border-[#E50914]/30 bg-[#121215] p-7 sm:p-8" data-testid="terms-contact">
            <div className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">14 — Contact</div>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-tight text-white">
              For questions regarding these Terms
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
