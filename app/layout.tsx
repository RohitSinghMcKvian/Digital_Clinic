import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Srinjoy Saha - Best Plastic Surgeon in Kolkata',
  description: 'Harvard-Trained Plastic Surgeon specializing in Regenerative Surgery. 20+ years experience, 7,500+ treatments, 97% patient satisfaction.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}