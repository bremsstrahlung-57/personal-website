import { ArchiveHeader } from "@/components/ArchiveHeader";

import { ContentFrame } from "@/components/ContentFrame";
import { SiteShell } from "@/components/SiteShell";
import { ProjectList } from "@/components/ProjectList";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ContentFrame>
        <ArchiveHeader
          eyebrow=""
          title="Projects"
          description=""
        />
        <ProjectList />
      </ContentFrame>
    </SiteShell>
  );
}
