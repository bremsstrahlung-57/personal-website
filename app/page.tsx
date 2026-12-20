import Hero from "@/components/Hero";
import { SiteShell } from "@/components/SiteShell";
import { siteUrl } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/" },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: "Sagar Sharma",
    givenName: "Sagar",
    familyName: "Sharma",
    alternateName: ["bremsstrahlung", "bremsstrahlung-57"],
    url: siteUrl,
    sameAs: [
      "https://github.com/bremsstrahlung-57",
      "https://x.com/sagar0x5",
      "https://www.linkedin.com/in/sagar-sharma-20a467262/",
    ],
  },
};

export default function Home() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
      <Hero />
    </SiteShell>
  );
}
