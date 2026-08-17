import './globals.css';

export const metadata = {
  title: 'Mopizor — Apple of Fortune',
  description: 'Assistant Apple of Fortune — Code promo LTM5',
  icons: { icon: '/apple.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
