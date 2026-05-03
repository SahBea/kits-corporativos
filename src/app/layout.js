import './globals.css';
import Link from 'next/link';
import styles from './layout.module.css';

export const metadata = {
  title: 'Montagem de Kits Corporativos',
  description: 'Crie seu kit corporativo personalizado com nossa plataforma interativa.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <nav className={styles.navBar}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/perfil" className={styles.navLink}>Minha Conta</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
