'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Scénario de log "tapé" en boucle dans le faux terminal.
 * Chaque entrée : { text, cls, pause } — cls = classe CSS de couleur.
 */
const SCRIPT = [
  { text: '$ devpulse watch --all', cls: 'term-prompt', pause: 600 },
  { text: '› Démarrage de la supervision sur 24 endpoints…', cls: 'term-dim', pause: 350 },
  { text: '[OK]  GET  /v1/users           200   38ms', cls: 'term-ok', pause: 220 },
  { text: '[OK]  GET  /v1/orders          200   54ms', cls: 'term-ok', pause: 220 },
  { text: '[OK]  POST /v1/checkout        201   91ms', cls: 'term-ok', pause: 220 },
  { text: '[WARN] GET /v1/search         200  412ms  · latence élevée', cls: 'term-warn', pause: 300 },
  { text: '[OK]  GET  /v1/inventory       200   47ms', cls: 'term-ok', pause: 220 },
  { text: '[ERR] GET  /v1/payments        503   timeout', cls: 'term-err', pause: 300 },
  { text: '› Alerte envoyée → Slack #incidents, PagerDuty', cls: 'term-dim', pause: 400 },
  { text: '[OK]  GET  /v1/payments        200   62ms  · rétabli', cls: 'term-ok', pause: 300 },
  { text: 'uptime 30j: 99.98%  ·  p95: 88ms  ·  incidents: 1', cls: 'term-label', pause: 900 },
];

const TYPE_SPEED = 18; // ms par caractère

export default function HeroTerminal() {
  const [lines, setLines] = useState([]); // lignes terminées
  const [current, setCurrent] = useState({ text: '', cls: 'term-dim' });
  const bodyRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const timers = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        const t = setTimeout(resolve, ms);
        timers.push(t);
      });

    async function run() {
      // boucle infinie tant que le composant est monté
      while (!cancelled) {
        setLines([]);
        for (let i = 0; i < SCRIPT.length; i += 1) {
          if (cancelled) return;
          const entry = SCRIPT[i];
          // effet typing caractère par caractère
          for (let c = 1; c <= entry.text.length; c += 1) {
            if (cancelled) return;
            setCurrent({ text: entry.text.slice(0, c), cls: entry.cls });
            await wait(TYPE_SPEED);
          }
          // ligne terminée -> on la fige
          setLines((prev) => [...prev, { text: entry.text, cls: entry.cls }]);
          setCurrent({ text: '', cls: entry.cls });
          await wait(entry.pause);
        }
        await wait(1800); // pause avant de relancer la boucle
      }
    }

    run();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  // auto-scroll vers le bas
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, current]);

  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="hero-text">
        <span className="hero-badge">
          <span className="brand-dot" aria-hidden="true" />
          Monitoring en temps réel
        </span>

        <h1 id="hero-title">
          Détectez les pannes d&apos;API <span className="grad">avant vos utilisateurs</span>.
        </h1>

        <p className="sub">
          DevPulse supervise vos endpoints 24/7, mesure la latence, vérifie les
          statuts HTTP et vous alerte en quelques secondes. Uptime, dashboards et
          intégrations — le tout dans une console pensée pour les devs.
        </p>

        <div className="hero-cta">
          <a href="#signup" className="btn btn-primary">
            Commencer gratuitement
          </a>
          <a href="#demo" className="btn btn-ghost">
            Voir une démo live
          </a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <strong>99,99%</strong>
            <span>SLA de disponibilité</span>
          </div>
          <div className="hero-stat">
            <strong>&lt; 30s</strong>
            <span>Délai d&apos;alerte</span>
          </div>
          <div className="hero-stat">
            <strong>40+</strong>
            <span>Intégrations</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="terminal" role="img" aria-label="Console DevPulse affichant des vérifications d'API en temps réel">
          <div className="terminal-bar">
            <span className="tdot r" aria-hidden="true" />
            <span className="tdot y" aria-hidden="true" />
            <span className="tdot g" aria-hidden="true" />
            <span className="terminal-title">devpulse — watch</span>
          </div>
          <div className="terminal-body" ref={bodyRef} aria-hidden="true">
            {lines.map((line, idx) => (
              <div key={idx} className={`term-line ${line.cls}`}>
                {line.text}
              </div>
            ))}
            <div className={`term-line ${current.cls}`}>
              {current.text}
              <span className="cursor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
