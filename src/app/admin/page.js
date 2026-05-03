'use client'
import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function AdminDashboard() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL') // ALL, PENDING, IN_PROGRESS, FINISHED

  useEffect(() => {
    fetchQuotes()
  }, [])

  const fetchQuotes = async () => {
    try {
      const res = await fetch('/api/quotes')
      if (res.ok) {
        const data = await res.json()
        setQuotes(data.quotes)
      } else {
        // Redirecionar se não for admin
        window.location.href = '/login'
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/admin/quotes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      if (res.ok) {
        setQuotes(prev => prev.map(q => q.id === id ? { ...q, status: newStatus } : q))
      }
    } catch (err) {
      alert('Erro ao atualizar status.')
    }
  }

  const filteredQuotes = filter === 'ALL' 
    ? quotes 
    : quotes.filter(q => q.status === filter)

  if (loading) return <div className={styles.loading}>Carregando painel...</div>

  return (
    <main className={styles.container}>
      <header className={styles.headerAdmin}>
        <h1 className={styles.title}>Painel de Orçamentos</h1>
        <div className={styles.adminNav}>
          <a href="/admin/catalogo" className={styles.btnNav}>Gerenciar Catálogo</a>
        </div>
      </header>

      <div className={styles.filters}>
        <button 
          className={`${styles.filterBtn} ${filter === 'ALL' ? styles.active : ''}`}
          onClick={() => setFilter('ALL')}
        >
          Todos ({quotes.length})
        </button>
        <button 
          className={`${styles.filterBtn} ${filter === 'PENDING' ? styles.active : ''}`}
          onClick={() => setFilter('PENDING')}
        >
          Pendentes
        </button>
        <button 
          className={`${styles.filterBtn} ${filter === 'IN_PROGRESS' ? styles.active : ''}`}
          onClick={() => setFilter('IN_PROGRESS')}
        >
          Em Processo
        </button>
        <button 
          className={`${styles.filterBtn} ${filter === 'FINISHED' ? styles.active : ''}`}
          onClick={() => setFilter('FINISHED')}
        >
          Finalizados
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Itens</th>
              <th>Data</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredQuotes.map(quote => {
              const items = JSON.parse(quote.items || '[]')
              return (
                <tr key={quote.id}>
                  <td className={styles.idCell}>{quote.id.slice(-6).toUpperCase()}</td>
                  <td>
                    <div className={styles.clientInfo}>
                      <strong>{quote.user.name}</strong>
                      <span>{quote.user.email}</span>
                    </div>
                  </td>
                  <td>
                    <ul className={styles.itemList}>
                      {items.map((item, idx) => (
                        <li key={idx}>{item.name}</li>
                      ))}
                    </ul>
                  </td>
                  <td>{new Date(quote.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[quote.status.toLowerCase()]}`}>
                      {quote.status}
                    </span>
                  </td>
                  <td>
                    <select 
                      className={styles.statusSelect}
                      value={quote.status}
                      onChange={(e) => updateStatus(quote.id, e.target.value)}
                    >
                      <option value="PENDING">Pendente</option>
                      <option value="IN_PROGRESS">Em Processo</option>
                      <option value="FINISHED">Finalizado</option>
                      <option value="REJECTED">Rejeitado</option>
                    </select>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </main>
  )
}
