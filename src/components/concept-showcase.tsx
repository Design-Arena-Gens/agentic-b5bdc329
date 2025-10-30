import { conceptCards } from "@/lib/content";

export function ConceptShowcase() {
  return (
    <section className="section section--grid">
      <header className="section__header">
        <p className="section__eyebrow">Core ideas</p>
        <h2>Build mental models that bridge math, physics, and computation.</h2>
        <p className="section__description">
          We unpack each concept with layered explanations, linking geometric visuals to linear algebra and quantum
          circuits so everything clicks together.
        </p>
      </header>

      <div className="grid grid--concepts">
        {conceptCards.map((concept) => (
          <article key={concept.title} className="card card--concept">
            <header>
              <h3>{concept.title}</h3>
              <p>{concept.subtitle}</p>
            </header>
            <p className="card__summary">{concept.summary}</p>
            <div className="card__tags">
              {concept.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
