'use client'

import { useState } from 'react'
import { DndContext, useDraggable, useDroppable, DragOverlay } from '@dnd-kit/core'
import styles from './page.module.css'

const availableProducts = [
  { id: 'prod-1', name: 'Copo Térmico 500ml', image: 'https://picsum.photos/seed/p1/100/100' },
  { id: 'prod-2', name: 'Mochila Executiva', image: 'https://picsum.photos/seed/p4/100/100' },
  { id: 'prod-3', name: 'Caneta Metálica', image: 'https://picsum.photos/seed/p5/100/100' },
  { id: 'prod-4', name: 'Caderno Moleskine', image: 'https://picsum.photos/seed/p6/100/100' },
]

function DraggableProduct({ product }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: product.id,
    data: product,
  })

  return (
    <div 
      ref={setNodeRef} 
      {...listeners} 
      {...attributes}
      className={`${styles.draggableProduct} ${isDragging ? styles.dragging : ''}`}
    >
      <img src={product.image} alt={product.name} />
      <span>{product.name}</span>
      <span style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>☰</span>
    </div>
  )
}

function DroppableKitArea({ items }) {
  const { isOver, setNodeRef } = useDroppable({
    id: 'kit-area',
  })

  return (
    <div 
      ref={setNodeRef} 
      className={`${styles.kitArea} ${isOver ? styles.isOver : ''}`}
    >
      {items.length === 0 ? (
        <p className={styles.emptyText}>Arraste os produtos aqui para montar o kit</p>
      ) : (
        <div className={styles.droppedItems}>
          {items.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className={styles.droppedItem}>
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function MontarKit() {
  const [kitItems, setKitItems] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [activeProduct, setActiveProduct] = useState(null)

  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleDragStart(event) {
    const { active } = event
    setActiveId(active.id)
    setActiveProduct(active.data.current)
  }

  function handleDragEnd(event) {
    const { active, over } = event
    setActiveId(null)
    setActiveProduct(null)

    if (over && over.id === 'kit-area') {
      const product = active.data.current
      setKitItems((prev) => [...prev, product])
    }
  }

  async function handleSubmitQuote() {
    if (kitItems.length === 0) {
      alert('Arraste ao menos um produto para o kit antes de solicitar.')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: kitItems })
      })
      
      const data = await res.json()
      if (!res.ok) {
        if (res.status === 401) {
          alert('Você precisa estar logado para enviar um orçamento.')
          window.location.href = '/login'
        } else {
          alert(data.error || 'Erro ao enviar.')
        }
      } else {
        alert('Orçamento solicitado com sucesso! Nossa equipe entrará em contato.')
        setKitItems([])
      }
    } catch (err) {
      alert('Erro de conexão.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="container" style={{ padding: '4rem 0' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Monte Seu Kit</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
          Arraste e solte os produtos da lista para a caixa ao lado.
        </p>
      </header>

      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className={styles.layout}>
          <DroppableKitArea items={kitItems} />
          
          <aside className={styles.sidebar}>
            <h2 className={styles.sidebarTitle}>Itens Disponíveis</h2>
            <div className={styles.productList}>
              {availableProducts.map(product => (
                <DraggableProduct key={product.id} product={product} />
              ))}
            </div>
            
            <button 
              className={styles.btnSubmit} 
              onClick={handleSubmitQuote}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : `Solicitar Orçamento (${kitItems.length} itens)`}
            </button>

            <button 
              className={styles.btnClear} 
              onClick={() => setKitItems([])}
              disabled={isSubmitting}
            >
              Limpar Kit
            </button>
          </aside>
        </div>

        <DragOverlay>
          {activeProduct ? (
            <div className={styles.draggableProduct} style={{ opacity: 0.8, cursor: 'grabbing' }}>
              <img src={activeProduct.image} alt={activeProduct.name} />
              <span>{activeProduct.name}</span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </main>
  )
}
