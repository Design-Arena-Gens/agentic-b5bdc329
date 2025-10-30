import { resourceLinks } from "@/lib/content";

export function ResourceHub() {
  return (
    <section id="resources" className="section section--resources">
      <header className="section__header">
        <p className="section__eyebrow">Go further</p>
        <h2>Curated resources to accelerate your quantum journey.</h2>
        <p className="section__description">
          Blend structured lessons with community-reviewed papers, tooling, and video walkthroughs. Each resource is
          tagged so you know exactly why it matters.
        </p>
      </header>

      <div className="grid grid--resources">
        {resourceLinks.map((resource) => (
          <a key={resource.url} className="resource" href={resource.url} target="_blank" rel="noreferrer">
            <span className="resource__type">{resource.type}</span>
            <span className="resource__label">{resource.label}</span>
            <span className="resource__icon">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
