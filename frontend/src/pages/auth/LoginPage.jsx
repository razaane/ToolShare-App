
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const user = await login({
        email: email.trim(),
        password,
      })

      const roleRoutes = {
        Admin: '/admin',
        Gestionnaire: '/manager',
        Utilisateur: '/client',
      }

      navigate(roleRoutes[user.role] || '/unauthorized', {
        replace: true,
      })
    } catch (err) {
      setError(err.message || 'Connexion échouée.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <section className="login-brand-panel">
        <div className="brand-logo">
          <span className="brand-logo-icon">T</span>
          <span>ToolShare</span>
        </div>

        <div className="brand-content">
          <span className="brand-eyebrow">SMART EQUIPMENT MANAGEMENT</span>

          <h1>
            Le bon matériel.
            <br />
            Au bon moment.
          </h1>

          <p>
            Une plateforme simple pour gérer, partager et réserver
            vos équipements professionnels.
          </p>

          <div className="brand-feature-list">
            <div>
              <span className="feature-icon">✓</span>
              Gestion centralisée du matériel
            </div>
            <div>
              <span className="feature-icon">✓</span>
              Réservations en toute simplicité
            </div>
            <div>
              <span className="feature-icon">✓</span>
              Suivi des équipements en temps réel
            </div>
          </div>
        </div>

        <div className="brand-footer">
          © 2026 ToolShare · Gestion intelligente des équipements
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-form-container">
          <div className="login-mobile-brand">
            <span className="brand-logo-icon">T</span>
            <span>ToolShare</span>
          </div>

          <span className="form-eyebrow">ESPACE PROFESSIONNEL</span>

          <h2>Bienvenue !</h2>

          <p className="login-subtitle">
            Connectez-vous à votre espace ToolShare.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="email">Adresse email</label>
              <input
                id="email"
                type="email"
                placeholder="nom@entreprise.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <div className="password-label-row">
                <label htmlFor="password">Mot de passe</label>
              </div>

              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Entrez votre mot de passe"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? 'Masquer' : 'Afficher'}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="alert">
                <span>!</span>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? 'Connexion en cours...' : 'Se connecter'}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="login-security-note">
            <span>🔒</span>
            Connexion sécurisée à votre espace professionnel
          </div>

          <p className="login-help">
            Vous n'avez pas encore de compte ?
            <br />
            Contactez l'administrateur de votre organisation.
          </p>
        </div>
      </section>
    </div>
  )
}

export default LoginPage
