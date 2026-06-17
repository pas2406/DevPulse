'use client';

import { useRef, useState } from 'react';

const ITEMS = [
  {
    q: 'Comment DevPulse détecte-t-il une panne ?',
    a: 'Nous interrogeons vos endpoints depuis 12 régions à l\'intervalle que vous définissez (jusqu\'à toutes les 5 secondes). Un incident n\'est déclaré qu\'après confirmation depuis plusieurs régions, pour éliminer les faux positifs liés au réseau.',
  },
  {
    q: 'Quels canaux d\'alerte sont supportés ?',
    a: 'E-mail, SMS, Slack, Microsoft Teams, Discord, PagerDuty, Opsgenie et webhooks personnalisés. Vous pouvez définir des règles d\'escalade et des fenêtres de maintenance pour éviter le bruit.',
  },
  {
    q: 'Puis-je surveiller des API privées ou internes ?',
    a: 'Oui. Avec les plans Pro et Enterprise, déployez un agent léger dans votre VPC pour superviser les services qui ne sont pas exposés sur Internet, tout en gardant les métriques centralisées.',
  },
  {
    q: 'Y a-t-il un essai gratuit ?',
    a: 'Le plan Starter est gratuit pour toujours. Les plans payants incluent un essai de 14 jours sans carte bancaire. Vous pouvez changer de plan ou annuler à tout moment.',
  },
  {
    q: 'Mes données sont-elles en sécurité ?',
    a: 'Les données sont chiffrées en transit (TLS 1.3) et au repos (AES-256). Nous proposons le SSO/SAML, des journaux d\'audit et une conformité RGPD sur les plans Enterprise.',
  },
];

function FaqRow({ item }) {
  const [open, setOpen] = useState(false);
  const answerRef = useRef(null);

  return (
    <div className="faq-item" data-open={open}>
      <button
        type="button"
        className="faq-q"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{item.q}</span>
        <span className="faq-icon" aria-hidden="true" />
      </button>
      <div
        className="faq-a"
        ref={answerRef}
        style={{
          maxHeight: open && answerRef.current ? `${answerRef.current.scrollHeight}px` : '0px',
        }}
      >
        <div className="faq-a-inner">{item.a}</div>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title">Questions fréquentes</h2>
          <p>Tout ce qu&apos;il faut savoir avant de superviser vos API avec DevPulse.</p>
        </div>

        <div className="faq-list">
          {ITEMS.map((item) => (
            <FaqRow key={item.q} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
