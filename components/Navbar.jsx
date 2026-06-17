export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="DevPulse, accueil">
          <span className="brand-dot" aria-hidden="true" />
          DevPulse
        </a>

        <nav aria-label="Navigation principale">
          <ul className="nav-links">
            <li>
              <a href="#features">Fonctionnalités</a>
            </li>
            <li>
              <a href="#pricing">Tarifs</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href="#docs">Docs</a>
            </li>
          </ul>
        </nav>

        <div className="nav-cta">
          <a href="#login" className="btn btn-ghost">
            Se connecter
          </a>
          <a href="#signup" className="btn btn-primary">
            Démarrer
          </a>
        </div>
      </div>
    </header>
  );
}
