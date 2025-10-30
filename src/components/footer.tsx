export function SiteFooter() {
  return (
    <footer className="footer">
      <div>
        <span className="footer__brand">Quantum Learning Lab</span>
        <p>
          Built for curious developers, physicists, and cross-disciplinary explorers who want to harness quantum
          computation.
        </p>
      </div>
      <nav className="footer__nav" aria-label="Footer">
        <a href="#learning-tracks">Learning tracks</a>
        <a href="#playground">Sandbox</a>
        <a href="#resources">Resources</a>
      </nav>
      <p className="footer__note">© {new Date().getFullYear()} Quantum Learning Lab. All learning journeys start here.</p>
    </footer>
  );
}
