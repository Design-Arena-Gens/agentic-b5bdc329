import { learningTracks } from "@/lib/content";

export function LearningTracks() {
  return (
    <section id="learning-tracks" className="section">
      <header className="section__header">
        <p className="section__eyebrow">Structured mastery</p>
        <h2>Choose a guided learning path tailored to your experience.</h2>
        <p className="section__description">
          Each track blends conceptual explanations with math derivations, visualizations, and hands-on challenges so you
          can move from novice to confident practitioner.
        </p>
      </header>

      <div className="grid grid--tracks">
        {learningTracks.map((track) => (
          <article key={track.id} className="card card--track">
            <div className="card__eyebrow">{track.level}</div>
            <h3>{track.title}</h3>
            <p className="card__summary">{track.description}</p>
            <ul className="card__bullets">
              {track.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <footer className="card__footer">
              <span>{track.duration}</span>
              <button type="button" className="button button--outline">
                View syllabus
              </button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
