import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentSection } from "@/components/ContentSection";
import { SiteShell } from "@/components/SiteShell";
import { writings } from "@/data/portfolio";

export default function WritingPage() {
  return (
    <SiteShell>
      <ArchiveHeader
        eyebrow="complete note archive"
        title="Research & writing"
        description="Longer notes, references, and research sketches around ML reliability, search systems, and practical technical learning."
      />
      <ContentSection
        eyebrow={`${writings.length} entries indexed`}
        title="All writing"
        description="Research notes and guides, collected in one place."
        items={writings}
      />
    </SiteShell>
  );
}
