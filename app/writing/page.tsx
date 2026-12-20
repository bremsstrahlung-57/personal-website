import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentSection } from "@/components/ContentSection";
import { ContentFrame } from "@/components/ContentFrame";
import { SiteShell } from "@/components/SiteShell";
import { writings } from "@/data/portfolio";

export const metadata = {
  title: "Research & writing",
  description: "Sagar Sharma’s research and notes on AI models, NumPy and search algorithms.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <SiteShell>
      <ContentFrame>
        <ArchiveHeader eyebrow="" title="Research & writing" description="" />
        <ContentSection
          eyebrow=""
          title=""
          description=""
          items={writings}
          showDates
        />
      </ContentFrame>
    </SiteShell>
  );
}
