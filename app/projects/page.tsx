import { ArchiveHeader } from "@/components/ArchiveHeader";

import { ContentFrame } from "@/components/ContentFrame";
import { SiteShell } from "@/components/SiteShell";
import { ProjectList } from "@/components/ProjectList";

export const metadata = {
  title: "Projects",
  description: "Explore Sagar Sharma’s projects, including Lodestone, Daemon and Bob, with demos and source code.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ContentFrame>
        <ArchiveHeader eyebrow="" title="Projects" description="" />
        <ProjectList />
      </ContentFrame>
    </SiteShell>
  );
}
