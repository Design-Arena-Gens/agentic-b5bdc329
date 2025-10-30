const milestones = [
  {
    phase: "Phase 1",
    title: "Classical to Quantum Mindset",
    description:
      "Contrast classical bits and qubits, build intuition for linear algebra prerequisites, and review complex numbers.",
    artifacts: ["Visualization cheatsheet", "Math primer", "Self-check quiz"]
  },
  {
    phase: "Phase 2",
    title: "Single-Qubit Mastery",
    description:
      "Navigate the Bloch sphere, practice rotation gates, and understand measurement theory with simulator support.",
    artifacts: ["Interactive Bloch explorer", "Gate decomposition lab", "Notebook exercises"]
  },
  {
    phase: "Phase 3",
    title: "Quantum Circuits & Algorithms",
    description:
      "Compose multi-qubit circuits, explore entanglement, and implement Grover, Deutsch-Jozsa, and phase estimation.",
    artifacts: ["Circuit challenges", "Algorithm visual explainers", "Complexity comparisons"]
  },
  {
    phase: "Phase 4",
    title: "Noise, Error, and Real Hardware",
    description:
      "Simulate noise channels, analyze error syndromes, and deploy to real quantum hardware with mitigation strategies.",
    artifacts: ["Noise model gallery", "Error-correction mini project", "Hardware deployment guide"]
  }
];

export function Roadmap() {
  return (
    <section className="section section--timeline">
      <header className="section__header">
        <p className="section__eyebrow">Roadmap</p>
        <h2>Progress through phases that balance intuition, math, and implementation.</h2>
        <p className="section__description">
          Each phase culminates in artifacts you can keep—cheatsheets, notebooks, and code templates—so knowledge sticks
          and transfers to real quantum SDKs.
        </p>
      </header>

      <ol className="timeline">
        {milestones.map((milestone) => (
          <li key={milestone.phase} className="timeline__item">
            <div className="timeline__marker" />
            <div className="timeline__content">
              <span className="timeline__phase">{milestone.phase}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
              <div className="timeline__artifacts">
                {milestone.artifacts.map((artifact) => (
                  <span key={artifact}>{artifact}</span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
