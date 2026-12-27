import Portfolio from "./components/portfolio";
import { profile } from "./data/profile";
import { site } from "./data/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site?.href,
  description: `Estudante do ${profile.degree} na ${profile.university} e técnico em Desenvolvimento de Sistemas.`,
  sameAs: [profile.github, profile.linkedin],
  affiliation: { "@type": "CollegeOrUniversity", name: profile.university },
  alumniOf: { "@type": "EducationalOrganization", name: "ETEC Pindamonhangaba" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Portfolio />
    </>
  );
}
