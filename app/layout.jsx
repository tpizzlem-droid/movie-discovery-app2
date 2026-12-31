import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { MovieProvider } from '@/context/movie-context';
import { Header } from '@/components/header';
import { Toaster } from 'sonner';
import './globals.css';
const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
export const metadata = {
    title: 'MovieHub - Discover Your Next Favorite Movie',
    description: 'Browse, search, and save movies. Discover new films across genres like Action, Drama, Comedy, Sci-Fi, and more.',
    generator: 'v0.app',
    keywords: ['movies', 'films', 'streaming', 'entertainment', 'movie discovery'],
    icons: {
        icon: [
            {
                url: '/icon-light-32x32.png',
                media: '(prefers-color-scheme: light)',
            },
            {
                url: '/icon-dark-32x32.png',
                media: '(prefers-color-scheme: dark)',
            },
            {
                url: '/icon.svg',
                type: 'image/svg+xml',
            },
        ],
        apple: '/apple-icon.png',
    },
};
export const viewport = {
    themeColor: '#0a0a0a',
};
export default function RootLayout({ children, }) {
    return (<html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <MovieProvider>
          <Header />
          <Toaster position="top-right" richColors closeButton />
          <main className="min-h-screen">
            {children}
          </main>
        </MovieProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>);
}
