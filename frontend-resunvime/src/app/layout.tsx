import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '../context/AuthContext';

export const metadata: Metadata = {
  title: 'RESUNVIME - Repositorio Universitario y Foro Estudiantil',
  description: 'Plataforma oficial de apuntes, guías y modelos de examen para estudiantes de la Universidad Nacional de Villa Mercedes (UNViMe).',
  keywords: ['UNViMe', 'Villa Mercedes', 'Resúmenes', 'Apuntes', 'Exámenes', 'Universidad', 'Estudiantes']
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="antialiased bg-gray-50 text-gray-900 selection:bg-sky-200 selection:text-sky-900 min-h-screen">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
