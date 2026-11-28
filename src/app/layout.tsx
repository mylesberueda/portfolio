import cn from 'classnames';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { Footer, Header } from '@/components/layout';

import './globals.css';
import { getAllPosts } from '@/lib/api';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'myles BERUEDA',
  description: 'My IDE is my canvas',
  openGraph: {},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [post] = getAllPosts();

  return (
    <html lang='en' data-theme='dracula'>
      <head>
        <link rel='apple-touch-icon' sizes='180x180' href='/favicon/apple-touch-icon.png' />
        <link rel='icon' type='image/png' sizes='32x32' href='/favicon/favicon-32x32.png' />
        <link rel='icon' type='image/png' sizes='16x16' href='/favicon/favicon-16x16.png' />
        <link rel='manifest' href='/favicon/site.webmanifest' />
        <link rel='mask-icon' href='/favicon/safari-pinned-tab.svg' color='#000000' />
        <link rel='shortcut icon' href='/favicon/favicon.ico' />
        <meta name='msapplication-TileColor' content='#000000' />
        <meta name='msapplication-config' content='/favicon/browserconfig.xml' />
        <meta name='theme-color' content='#000' />
        <link rel='alternate' type='application/rss+xml' href='/feed.xml' />
        <link rel='me' href='https://mstdn.social/@mylesberueda' />
      </head>
      <body className={cn(inter.className)}>
        <div className='min-h-screen'>
          <Header />
          {children}
        </div>
        <Footer post={post} />
      </body>
      <script
        type='text/javascript'
        src='http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=dcce6d7e65f65e9d57641771333535a6f6274508'
      />
    </html>
  );
}
