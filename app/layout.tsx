import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import type { Metadata } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = headers();
  const host = headersList.get('x-forwarded-host') || process.env.NEXTAUTH_URL || 'http://localhost:3000';
  const baseUrl = host.startsWith('http') ? host : `https://${host}`;

  return {
    title: 'Heilende Bewegungen – Praxis für Physiotherapie & Ordnungstherapien',
    description: 'Praxis für Physiotherapie & Ordnungstherapien in Oftersheim. Anja Imhof & Andreas Süveges. Yoga, Rückengymnastik, Meditation und mehr.',
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg',
    },
    openGraph: {
      title: 'Heilende Bewegungen – Physiotherapie & Ordnungstherapien',
      description: 'Ihre Praxis für Physiotherapie & Ordnungstherapien in Oftersheim. Seit 1995.',
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630 }],
      type: 'website',
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
