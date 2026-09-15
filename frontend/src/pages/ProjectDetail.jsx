import { useParams } from "react-router-dom";
import { StudyLayout } from "../components/StudyLayout";
import { PROJECTS } from "../data/content";

export default function ProjectDetail() {
  const { id } = useParams();
  const p = PROJECTS.find((x) => x.id === id);

  if (!p) {
    return (
      <div className="px-5 py-48 text-center font-mono-x text-xs uppercase tracking-[0.3em] text-white/50">
        Project not found.
      </div>
    );
  }

  return (
    <StudyLayout
      overline={`${p.type} — ${p.year}`}
      name={p.name}
      image={p.image}
      meta={[["Client", p.client], ["Event Type", p.type], ["Year", p.year], ["Location", p.location]]}
      stats={p.stats}
      sections={[
        { num: "01", title: "The Concept", text: p.concept, img: p.gallery[0], flip: false },
        { num: "02", title: "3D Visualization", text: p.visual, img: p.gallery[1], flip: true },
        { num: "03", title: "Final Execution", text: p.execution, img: p.gallery[2], flip: false },
      ]}
      gallery={p.gallery}
      backTo="/projects"
      backLabel="All Projects"
    />
  );
}
