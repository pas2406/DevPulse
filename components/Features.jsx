const FEATURES = [
  {
    icon: '📡',
    title: 'Uptime monitoring',
    desc: 'Checks HTTP, TCP et ping depuis 12 régions. Détection des pannes en moins de 30 secondes, 24/7.',
  },
  {
    icon: '🔔',
    title: 'Alertes instantanées',
    desc: 'Slack, PagerDuty, e-mail, SMS et webhooks. Politiques d\'escalade et silences planifiés.',
  },
  {
    icon: '🔌',
    title: 'Intégrations',
    desc: 'Plus de 40 connecteurs : Datadog, Grafana, Opsgenie, Discord, Teams et une API ouverte.',
  },
  {
    icon: '📊',
    title: 'Dashboards de latence',
    desc: 'Visualisez p50/p95/p99, codes de statut et taux d\'erreur. Rapports SLA exportables.',
  },
];

export default function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Fonctionnalités</span>
          <h2 id="features-title">Tout pour garder vos API en bonne santé</h2>
          <p>
            Une plateforme unique pour surveiller, alerter et comprendre le
            comportement de vos services en production.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f) => (
            <article className="feature-card" key={f.title}>
              <div className="feature-icon" aria-hidden="true">
                {f.icon}
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
