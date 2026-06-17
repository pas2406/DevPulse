const COMPANIES = [
  'Northwind',
  'Acme Cloud',
  'Vertex',
  'Lumina',
  'Quanta',
  'Hexapi',
];

export default function Logos() {
  return (
    <section className="logos" aria-label="Ils nous font confiance">
      <div className="container">
        <p>Adopté par les équipes plateforme &amp; SRE</p>
        <div className="logos-row">
          {COMPANIES.map((name) => (
            <span className="logo-item" key={name}>
              <span className="brand-dot" aria-hidden="true" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
