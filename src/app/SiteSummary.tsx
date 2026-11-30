import { education, experience, links, profile, projects, skills } from "@/content/content";
import { siteUrl } from "@/lib/site";

/**
 * Plain-text version of the portfolio, rendered on the server. Visually hidden (the OS is the visual
 * version), but readable by search engines, link-preview bots and screen readers.
 */
export function SiteSummary() {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    worksFor: { "@type": "Organization", name: profile.company.name },
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
    knowsAbout: Object.values(skills).flat(),
    sameAs: links.map((l) => l.url),
  };

  return (
    <article className="visually-hidden" aria-label="Text version of this site">
      <script
        type="application/ld+json"
        // JSON built from content.ts only; "<" is escaped so it can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
      />
      <h1>{profile.fullName}</h1>
      <p>
        {profile.role} · {profile.company.title}, {profile.company.name} · {profile.location} ·{" "}
        {profile.status}
      </p>
      <p>{profile.summary}</p>

      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <h3>
              {p.name} ({p.year})
            </h3>
            <p>
              {p.kind}. {p.summary}
            </p>
            <p>Built with {p.stack.join(", ")}.</p>
            {p.live && <a href={p.live}>Live site</a>} {p.repo && <a href={p.repo}>Source code</a>}
          </li>
        ))}
      </ul>

      <h2>Experience</h2>
      <ul>
        {experience.map((e) => (
          <li key={e.title}>
            {e.title}, {e.org} ({e.when}): {e.detail}
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul>
        {education.map((e) => (
          <li key={e.title}>
            {e.title}, {e.org} ({e.when})
          </li>
        ))}
      </ul>

      <h2>Skills</h2>
      <ul>
        {Object.entries(skills).map(([group, list]) => (
          <li key={group}>
            {group}: {list.join(", ")}
          </li>
        ))}
      </ul>

      <h2>Contact</h2>
      <ul>
        <li>
          Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        {links.map((l) => (
          <li key={l.url}>
            <a href={l.url}>{l.label}</a>
          </li>
        ))}
      </ul>
    </article>
  );
}
