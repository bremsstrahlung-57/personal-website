import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentSection } from "@/components/ContentSection";
import { ContentFrame } from "@/components/ContentFrame";
import { SiteShell } from "@/components/SiteShell";
import { projects } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ContentFrame>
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
      </ContentFrame>
    </SiteShell>
  );
}
