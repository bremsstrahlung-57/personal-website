import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentSection } from "@/components/ContentSection";
import { SiteShell } from "@/components/SiteShell";
import { projects } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ArchiveHeader
        eyebrow=""
        title="Projects"
        description=""
      />
      <ContentSection
        eyebrow=""
        title=""
        description=""
        items={projects}
      />
    </SiteShell>
  );
}
