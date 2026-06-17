import './globals.css';

const SITE_URL = 'https://devpulse.example.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DevPulse — Supervision & monitoring d\'API en temps réel',
    template: '%s | DevPulse',
  },
  description:
    'DevPulse surveille vos API 24/7 : uptime monitoring, alertes instantanées, dashboards de latence et intégrations. Détectez les incidents avant vos utilisateurs.',
  keywords: [
    'monitoring API',
    'supervision API',
    'uptime monitoring',
    'observabilité',
    'alertes',
    'latence',
    'statuts HTTP',
    'SRE',
    'devops',
    'dashboard API',
  ],
  authors: [{ name: 'DevPulse' }],
  creator: 'DevPulse',
  publisher: 'DevPulse',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'DevPulse',
    title: 'DevPulse — Supervision & monitoring d\'API en temps réel',
    description:
      'Surveillez vos API 24/7 : uptime, alertes instantanées, dashboards de latence et intégrations. Détectez les incidents avant vos utilisateurs.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DevPulse — tableau de bord de supervision d\'API',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevPulse — Supervision & monitoring d\'API en temps réel',
    description:
      'Surveillez vos API 24/7 : uptime, alertes instantanées, dashboards de latence et intégrations.',
    images: ['/og-image.png'],
    creator: '@devpulse',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
