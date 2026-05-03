import styles from './page.module.css'
import Link from 'next/link'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className="container">
        
        {/* HERO SECTION */}
        <section className={styles.heroSection}>
          {/* Decorações do fundo */}
          <div className={styles.decorationTopLeft}></div>
          <div className={styles.decorationBottomRight}></div>
          
          <div className={styles.heroContent}>
            <h1>Kits Corporativos <span className={styles.goldText}>Premium</span></h1>
            <p>Monte o kit ideal para sua equipe, clientes e parceiros.</p>
            <div className={styles.ctaButtons}>
              <a href="/montar-kit" className="btn-primary">Montar Meu Kit Agora</a>
              <a href="/kits" className={styles.btnSecondary}>Ver Referências</a>
            </div>
          </div>

          <div className={styles.heroImageContainer}>
            <img 
              src="/premium_kit_mockup.png" 
              alt="Kit Corporativo Premium" 
              className={styles.heroImage} 
            />
          </div>
        </section>

        {/* HISTORY SECTION */}
        <section className={styles.historySection}>
          <div className={styles.historyIconWrapper}>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.iconBuilding}>
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
              <path d="M9 22v-4h6v4"></path>
              <path d="M8 6h.01"></path>
              <path d="M16 6h.01"></path>
              <path d="M12 6h.01"></path>
              <path d="M12 10h.01"></path>
              <path d="M12 14h.01"></path>
              <path d="M16 10h.01"></path>
              <path d="M16 14h.01"></path>
              <path d="M8 10h.01"></path>
              <path d="M8 14h.01"></path>
            </svg>
          </div>
          
          <div className={styles.historyContent}>
            <h2>Nossa História</h2>
            <p>
              Somos especialistas em transformar ideias em presentes memoráveis. Desde 2020, trabalhamos com produtos de alta qualidade como copos térmicos, ecobags, canetas premium e muito mais para empresas que desejam valorizar seus colaboradores.
            </p>
          </div>

          <div className={styles.historyDots}></div>
        </section>

      </div>
    </main>
  )
}
