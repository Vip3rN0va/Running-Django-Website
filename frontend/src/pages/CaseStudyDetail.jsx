import { useParams } from "react-router-dom";
import { StudyLayout } from "../components/StudyLayout";
import { CASE_STUDIES } from "../data/content";

export default function CaseStudyDetail() {
  const { id } = useParams();
  const c = CASE_STUDIES.find((x) => x.id === id);

  if (!c) {
    return (
      <div className="px-5 py-48 text-center font-mono-x text-xs uppercase tracking-[0.3em] text-white/50">
        Case study not found.
      </div>
    );
  }

  return (
    <StudyLayout
      overline={`Case Study — ${c.client} — ${c.year}`}
      name={c.name}
      image={c.image}
      meta={[["Client", c.client], ["Event Type", c.type], ["Year", c.year], ["Location", c.location]]}
      stats={c.stats}
      sections={[
        { num: "01", title: "The Challenge", text: c.challenge, flip: false },
        { num: "02", title: "The Concept", text: c.concept, img: c.gallery[0], flip: true },
        { num: "03", title: "Design Approach", text: c.approach, img: c.gallery[1], flip: false },
        { num: "04", title: "Execution", text: c.execution, img: c.gallery[2], flip: true },
        { num: "05", title: "Final Result", text: c.result, flip: false },
      ]}
      gallery={c.gallery}
      backTo="/case-studies"
      backLabel="All Case Studies"
    />
  );
}
