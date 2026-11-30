import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { MobileNav } from '@/components/MobileNav';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0F3E2E',
};

export const metadata: Metadata = {
  title: 'Tiranga Tea & Healthy Snacks | Pure Himalayan Green Tea & Wholesome Farm Snacks',
  description:
    'Discover pure unfermented Himalayan whole leaf green teas, sun-dried lemon & honey blends, and guilt-free oil-free roasted sprouted snacks. Certified 100% organic, FSSAI quality assured, and delivered fresh to your doorstep across India from Kolhapur.',
  keywords: [
    'Tiranga Tea',
    'Tiranga Healthy Snacks',
    'Himalayan Green Tea',
    'Lemon Green Tea',
    'Honey Green Tea',
    'Black Coffee',
    'Sprouts Bhel',
    'Peanuts with Jaggery Laddu',
    'Healthy Oats',
    'Fresh Healthy Salad',
    'Organic Tea India',
    'Whole Leaf Tea',
  ],
  authors: [{ name: 'Tiranga Tea & Foods Co.' }],
  openGraph: {
    title: 'Tiranga Tea & Healthy Snacks',
    description:
      'Pure Himalayan whole leaf green teas and oil-free roasted sprouted healthy snacks delivered fresh across India.',
    siteName: 'Tiranga Tea & Healthy Snacks',
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-light.svg', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-dark.svg', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon-light.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('tiranga_theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-tea-cream dark:bg-dark-bg text-tea-dark dark:text-dark-text selection:bg-tea-gold/30 selection:text-tea-dark transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FoodEstablishment',
              name: 'Tiranga Tea & Healthy Snacks',
              description: 'Pure Himalayan whole leaf green teas and oil-free roasted snacks handcrafted in Kolhapur.',
              telephone: ['+91 8390092632', '+91 8788061690'],
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Near Rankala',
                addressLocality: 'Kolhapur',
                addressRegion: 'Maharashtra',
                postalCode: '416012',
                addressCountry: 'IN',
              },
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+91-8390092632',
                  contactType: 'customer service',
                  availableLanguage: ['English', 'Hindi', 'Marathi'],
                },
                {
                  '@type': 'ContactPoint',
                  telephone: '+91-8788061690',
                  contactType: 'customer support',
                  availableLanguage: ['English', 'Hindi', 'Marathi'],
                },
              ],
            }),
          }}
        />
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
                <CartDrawer />
                <WhatsAppButton />
                <MobileNav />
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
