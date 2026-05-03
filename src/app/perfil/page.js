'use client'
import { useState, useEffect } from 'react'
import styles from './page.module.css'
import Link from 'next/link'

export default function Perfil() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('hub') // hub, edit, quotes, kits

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (res.ok) {
        window.location.href = '/login'
      }
    } catch (err) {
      console.error('Erro ao sair:', err)
    }
  }

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/user/profile')
      
      if (res.ok) {
        const data = await res.json()
        setUser(data)
      } else if (res.status === 401) {
        window.location.href = '/login'
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  if (loading) return <div className={styles.loading}>Carregando painel...</div>
  if (!user) return null

  const isAdmin = user.role === 'ADMIN'

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Olá, {user.name.split(' ')[0]}!</h1>
        <p className={styles.subtitle}>
          Bem-vindo ao seu painel de {isAdmin ? 'Administrador' : 'Cliente'}.
        </p>
      </header>

      {activeTab === 'hub' && (
        <div className={styles.hubGrid}>
          {/* CLIENT HUB BUTTONS */}
          {!isAdmin && (
            <>
              <button onClick={() => setActiveTab('quotes')} className={styles.hubCard}>
                <span className={styles.hubIcon}>📄</span>
                <h3>Meus Orçamentos</h3>
                <p>Veja o status dos seus pedidos em tempo real.</p>
              </button>
              <button onClick={() => setActiveTab('kits')} className={styles.hubCard}>
                <span className={styles.hubIcon}>🎁</span>
                <h3>Kits Salvos</h3>
                <p>Gerencie as composições que você criou.</p>
              </button>
            </>
          )}

          {/* ADMIN HUB BUTTONS */}
          {isAdmin && (
            <>
              <Link href="/admin" className={styles.hubCard}>
                <span className={styles.hubIcon}>📊</span>
                <h3>Gerenciar Orçamentos</h3>
                <p>Veja e atualize o status de todos os pedidos.</p>
              </Link>
              <Link href="/admin/catalogo" className={styles.hubCard}>
                <span className={styles.hubIcon}>🛍️</span>
                <h3>Gerenciar Catálogo</h3>
                <p>Adicione, edite ou remova produtos do site.</p>
              </Link>
            </>
          )}

          {/* COMMON BUTTON */}
          <button onClick={() => setActiveTab('edit')} className={styles.hubCard}>
            <span className={styles.hubIcon}>⚙️</span>
            <h3>Editar Perfil</h3>
            <p>Atualize suas informações de contato e senha.</p>
          </button>

          {/* LOGOUT BUTTON */}
          <button onClick={handleLogout} className={`${styles.hubCard} ${styles.logoutCard}`}>
            <span className={styles.hubIcon}>🚪</span>
            <h3>Sair da Conta</h3>
            <p>Encerre sua sessão com segurança.</p>
          </button>
        </div>
      )}

      {/* SUB-PAGES (QUOTES, EDIT, etc.) */}
      {activeTab !== 'hub' && (
        <div className={styles.subPage}>
          <button onClick={() => setActiveTab('hub')} className={styles.btnBack}>
            ← Voltar ao Início
          </button>

          {activeTab === 'quotes' && (
            <section className={styles.section}>
              <h2>Meus Orçamentos</h2>
              {user.quotes?.length === 0 ? (
                <p>Você ainda não solicitou orçamentos.</p>
              ) : (
                <div className={styles.quoteList}>
                  {user.quotes.map(q => (
                    <div key={q.id} className={styles.quoteItem}>
                      <div>
                        <strong>Pedido #{q.id.slice(-6).toUpperCase()}</strong>
                        <p>{new Date(q.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`${styles.status} ${styles[q.status.toLowerCase()]}`}>
                        {q.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === 'edit' && (
            <section className={styles.section}>
              <h2>Editar Informações Pessoais</h2>
              <form className={styles.form}>
                <div className={styles.formGroup}>
                  <label>Nome Completo</label>
                  <input defaultValue={user.name} />
                </div>
                <div className={styles.formGroup}>
                  <label>E-mail</label>
                  <input defaultValue={user.email} />
                </div>
                <button type="button" className={styles.btnSave} onClick={() => alert('Dados salvos!')}>
                  Salvar Alterações
                </button>
              </form>
            </section>
          )}

          {activeTab === 'kits' && (
            <section className={styles.section}>
              <h2>Meus Kits Salvos</h2>
              <p>Seus rascunhos de kits aparecerão aqui em breve.</p>
            </section>
          )}
        </div>
      )}
    </main>
  )
}
