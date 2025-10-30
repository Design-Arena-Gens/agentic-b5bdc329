import { experimentScenarios } from "@/lib/content";

export function ExperimentStudio() {
  return (
    <section className="section section--studio">
      <header className="section__header">
        <p className="section__eyebrow">Experiment studio</p>
        <h2>Layer experiments to see how circuits behave under the hood.</h2>
        <p className="section__description">
          Preview interactive labs that blend circuit editors, math notes, and visual outputs. Each scenario is built to
          transfer seamlessly to frameworks like Qiskit or Cirq.
        </p>
      </header>

      <div className="studio">
        {experimentScenarios.map((experiment) => (
          <article key={experiment.id} className="studio__panel">
            <div className="studio__circuit">
              {experiment.circuit.map((gate, index) => (
                <div key={gate} className="studio__gate" style={{ animationDelay: `${index * 0.1}s` }}>
                  {gate}
                </div>
              ))}
            </div>
            <div className="studio__content">
              <h3>{experiment.title}</h3>
              <p>{experiment.description}</p>
              <p className="studio__insight">{experiment.insight}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
