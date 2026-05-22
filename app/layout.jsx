import './globals.css';

export const metadata = {
  title: 'Biplob Sutra Dhar — Full Stack Developer',
  description: 'Full Stack Developer specializing in React, Next.js, Node.js, and Laravel. Building production-grade web applications.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'Laravel', 'Bangladesh'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
