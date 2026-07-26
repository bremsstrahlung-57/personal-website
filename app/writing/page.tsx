import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentSection } from "@/components/ContentSection";
import { SiteShell } from "@/components/SiteShell";
import { writings } from "@/data/portfolio";

export default function WritingPage() {
  return (
    <SiteShell>
      <ArchiveHeader
        eyebrow=""
        title="Research & writing"
        description=""
      />
      <ContentSection
        eyebrow=""
        title=""
        description=""
        items={writings}
      />
    </SiteShell>
  );
}
