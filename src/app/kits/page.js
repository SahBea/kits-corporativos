import styles from './page.module.css'

const kits = [
  {
    id: 1,
    name: 'Kit Boas-Vindas Essencial',
    description: 'A maneira perfeita de receber novos colaboradores. Prático, elegante e focado no dia a dia do escritório.',
    image: 'https://picsum.photos/seed/kit1/600/400',
    tags: ['Onboarding', 'Escritório'],
    items: ['Ecobag de Algodão', 'Caderno Moleskine', 'Caneta de Metal']
  },
  {
    id: 2,
    name: 'Kit Executivo Premium',
    description: 'Para parceiros de alto valor e diretoria. Produtos de alta durabilidade e acabamento impecável.',
    image: 'https://picsum.photos/seed/kit2/600/400',
    tags: ['Premium', 'VIP'],
    items: ['Copo Térmico', 'Mochila de Couro Sintético', 'Powerbank']
  },
  {
    id: 3,
    name: 'Kit Fim de Ano Celebração',
    description: 'Celebre as conquistas do ano com um kit focado em bem-estar e brindes.',
    image: 'https://picsum.photos/seed/kit3/600/400',
    tags: ['Festas', 'Fim de Ano'],
    items: ['Taças de Cristal', 'Vinho Espumante', 'Caixa Decorada Especial']
  },
  {
    id: 4,
    name: 'Kit Tech Home Office',
    description: 'Equipe sua equipe com tudo o que precisam para trabalhar com conforto de casa.',
    image: 'https://picsum.photos/seed/kit4/600/400',
    tags: ['Tecnologia', 'Home Office'],
    items: ['Headset Bluetooth', 'Mousepad Ergonômico', 'Suporte para Notebook']
  }
]

export default function Kits() {
  return (
    <main className="container" style={{ padding: '4rem 0' }}>
      <header className={styles.header}>
        <h1 className={styles.title}>Galeria de Kits</h1>
        <p className={styles.subtitle}>
          Explore nossa seleção de kits corporativos já elaborados. Use-os como base para inspirar sua própria criação ou monte um igualzinho.
        </p>
      </header>

      <div className={styles.grid}>
        {kits.map((kit) => (
          <div key={kit.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={kit.image} alt={kit.name} className={styles.image} />
            </div>
            <div className={styles.content}>
              <h2 className={styles.cardTitle}>{kit.name}</h2>
              <div className={styles.tags}>
                {kit.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
              <p className={styles.description}>{kit.description}</p>
              <div className={styles.buttonWrapper}>
                <a href="/montar-kit" className={styles.btnAction}>
                  Usar como Inspiração
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
