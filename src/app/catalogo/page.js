'use client'

import { useState } from 'react'
import styles from './page.module.css'

const categories = [
  {
    name: 'Copos',
    subcategories: ['Copos Térmicos', 'Copos de Acrílico', 'Taças']
  },
  {
    name: 'Bolsas e Sacolas',
    subcategories: ['Ecobags', 'Mochilas Executivas', 'Nécessaires']
  },
  {
    name: 'Escritório',
    subcategories: ['Canetas Premium', 'Cadernos e Agendas', 'Organizadores']
  },
  {
    name: 'Tecnologia',
    subcategories: ['Powerbanks', 'Fones Bluetooth', 'Caixas de Som']
  }
]

const products = [
  { id: 1, name: 'Copo Térmico 500ml', category: 'Copos Térmicos', description: 'Mantém a bebida gelada por 4h e quente por 1h.', image: 'https://picsum.photos/seed/p1/400/400' },
  { id: 2, name: 'Copo Acrílico com Canudo', category: 'Copos de Acrílico', description: 'Copo de 400ml transparente, ideal para o verão.', image: 'https://picsum.photos/seed/p2/400/400' },
  { id: 3, name: 'Ecobag de Algodão Cru', category: 'Ecobags', description: 'Ecológica, resistente e com ampla área de impressão.', image: 'https://picsum.photos/seed/p3/400/400' },
  { id: 4, name: 'Mochila Notebook', category: 'Mochilas Executivas', description: 'Design minimalista, resistente à água.', image: 'https://picsum.photos/seed/p4/400/400' },
  { id: 5, name: 'Caneta Metálica Executiva', category: 'Canetas Premium', description: 'Tinta azul, corpo em metal com detalhes cromados.', image: 'https://picsum.photos/seed/p5/400/400' },
  { id: 6, name: 'Caderno Moleskine', category: 'Cadernos e Agendas', description: 'Capa dura, folhas amareladas sem pauta.', image: 'https://picsum.photos/seed/p6/400/400' },
  { id: 7, name: 'Carregador Portátil 10k', category: 'Powerbanks', description: 'Carrega até 3x um smartphone comum. Compacto.', image: 'https://picsum.photos/seed/p7/400/400' },
  { id: 8, name: 'Fone Headphone BT', category: 'Fones Bluetooth', description: 'Alta qualidade de som e isolamento acústico.', image: 'https://picsum.photos/seed/p8/400/400' },
]

export default function Catalogo() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  // Filtra os produtos com base na categoria selecionada
  const filteredProducts = selectedCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <main className="container" style={{ padding: '4rem 0' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>Catálogo de Produtos</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
          Navegue pelas opções disponíveis para compor o seu kit.
        </p>
      </header>

      <button 
        className={styles.toggleButton} 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        ☰
      </button>

      <div className={styles.layout}>
        <aside className={`${styles.sidebarWrapper} ${!isSidebarOpen ? styles.closed : ''}`}>
          
          <div className={styles.categoryGroup}>
            <h3 className={styles.categoryTitle}>Filtro Geral</h3>
            <ul className={styles.categoryList}>
              <li 
                className={`${styles.categoryItem} ${selectedCategory === 'Todos' ? styles.active : ''}`}
                onClick={() => setSelectedCategory('Todos')}
              >
                Todos os Produtos
              </li>
            </ul>
          </div>

          {categories.map((cat) => (
            <div key={cat.name} className={styles.categoryGroup}>
              <h3 className={styles.categoryTitle}>{cat.name}</h3>
              <ul className={styles.categoryList}>
                {cat.subcategories.map(sub => (
                  <li 
                    key={sub} 
                    className={`${styles.categoryItem} ${selectedCategory === sub ? styles.active : ''}`}
                    onClick={() => setSelectedCategory(sub)}
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        <section className={styles.mainContent}>
          {filteredProducts.length > 0 ? (
            <div className={styles.grid}>
              {filteredProducts.map((product) => (
                <div key={product.id} className={styles.productCard}>
                  <img src={product.image} alt={product.name} className={styles.productImage} />
                  <div className={styles.productInfo}>
                    <span className={styles.productCategory}>{product.category}</span>
                    <h3 className={styles.productName}>{product.name}</h3>
                    <p className={styles.productDescription}>{product.description}</p>
                    <button className={styles.btnSelect}>Adicionar ao Kit</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              Nenhum produto encontrado nesta categoria.
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
