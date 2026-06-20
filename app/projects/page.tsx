import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentSection } from "@/components/ContentSection";
import { SiteShell } from "@/components/SiteShell";
import { projects } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ArchiveHeader
        eyebrow="complete build log"
        title="Projects"
        description="The full project archive, including the three highlighted builds from the homepage plus other things i have build."
      />
      <ContentSection
        eyebrow={`${projects.length} entries indexed`}
        title="All projects"
        description="Systems, search, command-line tools, audio experiments, and web interfaces."
        items={projects}
      />
    </SiteShell>
  );
}
