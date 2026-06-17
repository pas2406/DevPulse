const COLUMNS = [
  {
    title: 'Produit',
    links: [
      { label: 'Fonctionnalités', href: '#features' },
      { label: 'Tarifs', href: '#pricing' },
      { label: 'Intégrations', href: '#features' },
      { label: 'Changelog', href: '#changelog' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Documentation', href: '#docs' },
      { label: 'Référence API', href: '#api' },
      { label: 'Statut', href: '#status' },
      { label: 'Blog', href: '#blog' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'Confidentialité', href: '#privacy' },
      { label: 'Conditions', href: '#terms' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Pied de page">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <span className="brand-dot" aria-hidden="true" />
              DevPulse
            </a>
            <p>
              La supervision d&apos;API pensée pour les développeurs. Surveillez,
              alertez et restez en ligne.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {year} DevPulse. Tous droits réservés.</span>
          <span className="footer-status">
            <span className="dot" aria-hidden="true" />
            Tous les systèmes opérationnels
          </span>
        </div>
      </div>
    </footer>
  );
}
