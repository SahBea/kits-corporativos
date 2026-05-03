'use client'
import { useState } from 'react'

import styles from './page.module.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      
      const data = await res.json()
      
      if (!res.ok) {
        setError(data.error || 'Erro ao realizar login')
      } else {
        window.location.href = '/perfil'
      }
    } catch (err) {
      setError('Erro de conexão')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h1 className={styles.title}>Entrar</h1>
        <p className={styles.subtitle}>Acesse sua conta para gerenciar seus orçamentos.</p>
        
        {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="email">E-mail</label>
            <input 
              className={styles.input} 
              type="email" 
              id="email" 
              name="email"
              autocomplete="email"
              placeholder="seu@email.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="password">Senha</label>
            <input 
              className={styles.input} 
              type="password" 
              id="password" 
              name="password"
              autocomplete="current-password"
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className={styles.btnSubmit} disabled={loading}>
            {loading ? 'Processando...' : 'Entrar'}
          </button>
        </form>

        <div className={styles.footer}>
          Não tem uma conta? <a href="/cadastro" className={styles.link}>Cadastre-se</a>
        </div>
      </div>
    </div>
  )
}
