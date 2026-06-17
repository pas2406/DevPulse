'use client';

import { useState } from 'react';

const PLANS = [
  {
    name: 'Starter',
    desc: 'Pour les projets perso et les petites équipes qui démarrent.',
    monthly: 0,
    featured: false,
    cta: 'Commencer gratuitement',
    features: [
      '5 monitors',
      'Intervalle 60s',
      'Alertes e-mail',
      'Rétention 7 jours',
      '1 utilisateur',
    ],
  },
  {
    name: 'Pro',
    desc: 'Pour les équipes produit qui ont besoin de fiabilité.',
    monthly: 29,
    featured: true,
    cta: 'Essai de 14 jours',
    features: [
      '100 monitors',
      'Intervalle 10s',
      'Slack, PagerDuty, SMS',
      'Rétention 90 jours',
      'Jusqu\'à 10 utilisateurs',
      'Pages de statut publiques',
    ],
  },
  {
    name: 'Enterprise',
    desc: 'Pour les organisations à fort trafic et exigences SLA.',
    monthly: 99,
    featured: false,
    cta: 'Contacter le commercial',
    features: [
      'Monitors illimités',
      'Intervalle 5s',
      'SSO & SAML',
      'Rétention 1 an',
      'Utilisateurs illimités',
      'SLA 99,99% & support dédié',
    ],
  },
];

const ANNUAL_DISCOUNT = 0.2; // -20%

function formatPrice(value) {
  return Number.isInteger(value) ? value.toString() : value.toFixed(2);
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="section" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Tarifs</span>
          <h2 id="pricing-title">Une tarification simple et transparente</h2>
          <p>Changez ou annulez à tout moment. Pas de carte requise pour démarrer.</p>
        </div>

        <div className="billing-toggle">
          <span className={`toggle-label ${!annual ? 'active' : ''}`}>Mensuel</span>
          <button
            type="button"
            className="switch"
            data-on={annual}
            role="switch"
            aria-checked={annual}
            aria-label="Basculer la facturation mensuelle ou annuelle"
            onClick={() => setAnnual((v) => !v)}
          >
            <span className="switch-knob" aria-hidden="true" />
          </button>
          <span className={`toggle-label ${annual ? 'active' : ''}`}>
            Annuel
            <span className="toggle-save">−20%</span>
          </span>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => {
            // prix mensuel facturé annuellement = mensuel * (1 - remise)
            const monthlyWhenAnnual = plan.monthly * (1 - ANNUAL_DISCOUNT);
            const displayed = annual ? monthlyWhenAnnual : plan.monthly;
            const isFree = plan.monthly === 0;
            const billedNote = isFree
              ? 'Gratuit pour toujours'
              : annual
              ? `Facturé ${formatPrice(monthlyWhenAnnual * 12)} € / an`
              : 'Facturé mensuellement';

            return (
              <article
                key={plan.name}
                className={`plan ${plan.featured ? 'featured' : ''}`}
              >
                {plan.featured && <span className="plan-tag">Le plus populaire</span>}
                <h3>{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>

                <div className="plan-price">
                  <span className="amount">
                    {isFree ? '0 €' : `${formatPrice(displayed)} €`}
                  </span>
                  {!isFree && <span className="per">/ mois</span>}
                </div>
                <p className="plan-billed">{billedNote}</p>

                <ul>
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <span className="check" aria-hidden="true">
                        ✓
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href="#signup"
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {plan.cta}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
