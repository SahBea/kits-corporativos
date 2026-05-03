'use client'
import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function AdminCatalogo() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingProduct, setEditingProduct] = useState(null)
  
  // Form State
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [categoryId, setCategoryId] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch('/api/admin/products'),
        fetch('/api/catalogo') // This endpoint usually returns categories or data
      ])
      
      const prods = await prodRes.json()
      // Note: Assuming /api/catalogo returns categories or something we can use
      // For now let's just use a hardcoded category if not found
      setProducts(prods)
      setLoading(false)
    } catch (err) {
      console.error(err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const method = editingProduct ? 'PUT' : 'POST'
    const body = { name, description, price, imageUrl, categoryId }
    if (editingProduct) body.id = editingProduct.id

    try {
      const res = await fetch('/api/admin/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      if (res.ok) {
        alert(editingProduct ? 'Produto atualizado!' : 'Produto criado!')
        resetForm()
        fetchData()
      }
    } catch (err) {
      alert('Erro ao salvar produto.')
    }
  }

  const deleteProduct = async (id) => {
    if (!confirm('Tem certeza?')) return
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' })
      if (res.ok) fetchData()
    } catch (err) {
      alert('Erro ao remover.')
    }
  }

  const startEdit = (p) => {
    setEditingProduct(p)
    setName(p.name)
    setDescription(p.description || '')
    setPrice(p.price || '')
    setImageUrl(p.imageUrl || '')
    setCategoryId(p.categoryId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setEditingProduct(null)
    setName('')
    setDescription('')
    setPrice('')
    setImageUrl('')
    setCategoryId('')
  }

  if (loading) return <div className={styles.loading}>Carregando catálogo...</div>

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Gerenciar Catálogo</h1>
        <a href="/admin" className={styles.btnBack}>Voltar para Orçamentos</a>
      </header>

      <div className={styles.grid}>
        {/* Formulário */}
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>{editingProduct ? 'Editar Produto' : 'Novo Produto'}</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Nome do Produto</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className={styles.formGroup}>
              <label>Descrição</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Preço (R$)</label>
                <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
              </div>
              <div className={styles.formGroup}>
                <label>ID Categoria (Temp)</label>
                <input value={categoryId} onChange={(e) => setCategoryId(e.target.value)} placeholder="Ex: clm..." required />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>URL da Imagem</label>
              <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
            </div>
            
            <div className={styles.actions}>
              <button type="submit" className={styles.btnSave}>
                {editingProduct ? 'Atualizar Produto' : 'Cadastrar Produto'}
              </button>
              {editingProduct && (
                <button type="button" onClick={resetForm} className={styles.btnCancel}>Cancelar</button>
              )}
            </div>
          </form>
        </section>

        {/* Lista de Produtos */}
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Produtos Cadastrados</h2>
          <div className={styles.productList}>
            {products.map(product => (
              <div key={product.id} className={styles.productItem}>
                <img src={product.imageUrl || 'https://via.placeholder.com/50'} alt={product.name} />
                <div className={styles.productInfo}>
                  <strong>{product.name}</strong>
                  <span>R$ {product.price?.toFixed(2)}</span>
                </div>
                <div className={styles.itemActions}>
                  <button onClick={() => startEdit(product)} className={styles.btnIconEdit}>✎</button>
                  <button onClick={() => deleteProduct(product.id)} className={styles.btnIconDel}>✕</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
