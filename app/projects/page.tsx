import WorksSection from "@/components/sections/WorksSection";

export const metadata = { title: "All projects — Arnav Sharma" };

export default function Projects() {
  return (
    <main className="archive">
      <WorksSection all />
    </main>
  );
}
