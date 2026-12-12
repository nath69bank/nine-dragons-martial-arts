import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Lock, MessageCircle } from 'lucide-react'

export default function Login() {
  const { signIn }           = useAuth()
  const navigate             = useNavigate()
  const [params]             = useSearchParams()

  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const reason = params.get('reason')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await signIn(email, password)
    if (error) { setError(error.message); setLoading(false); return }
    navigate('/member')
  }

  function openChatbot() {
    // Dispatch a custom event that LeadChatbot listens for
    window.dispatchEvent(new CustomEvent('open-chatbot'))
    navigate('/')
  }

  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Brand backdrop — same texture language as the public site */}
      <div className="absolute inset-0 dragon-scales pointer-events-none" />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 600,
          height: 600,
          top: '12%',
          left: '50%',
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(circle, rgba(26,79,200,0.16) 0%, rgba(201,161,74,0.05) 42%, transparent 70%)',
        }}
      />

      {/* Brand */}
      <Link to="/" className="relative z-10 mb-8 flex flex-col items-center gap-2">
        <img
          src="/logo.jpeg"
          alt="Nine Dragons"
          className="h-16 w-16 rounded-full object-cover border-2 border-gold"
          style={{ filter: 'drop-shadow(0 0 14px rgba(201,161,74,0.35))' }}
        />
        <span className="font-serif italic text-gold text-xl">Nine Dragons Martial Arts</span>
      </Link>

      <div className="relative z-10 w-full max-w-sm">

        {/* Login card */}
        <div className="portal-card rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 dragon-scales opacity-20 pointer-events-none" />

          <span className="portal-kicker mb-3">Members Portal</span>
          <div className="relative flex items-center gap-2 mb-6">
            <Lock size={15} className="text-gold" />
            <h1 className="text-sm font-semibold text-foreground tracking-wide uppercase">Sign In</h1>
          </div>

          {/* Status banners */}
          {reason === 'inactive' && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              Your membership has been deactivated. Contact your instructor to reactivate.
            </div>
          )}
          {reason === 'pending' && (
            <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
              Your account is awaiting approval. You'll receive an email once it's activated.
            </div>
          )}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-foreground/70 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="portal-input w-full rounded-lg px-4 py-2.5"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm text-foreground/70 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="portal-input w-full rounded-lg px-4 py-2.5"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full font-bold tracking-[0.1em] uppercase text-sm rounded-lg py-3 transition-opacity hover:opacity-90 active:scale-[0.99] disabled:opacity-50"
              style={{
                background: 'linear-gradient(135deg, #c9a14a 0%, #e0c060 50%, #c9a14a 100%)',
                color: '#0a1020',
                boxShadow: '0 0 30px rgba(201,161,74,0.22)',
              }}
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Invite-only explainer */}
        <div className="mt-4 p-5 rounded-2xl portal-card text-center">
          <p className="text-xs text-foreground/50 leading-relaxed mb-3">
            The members area is <span className="text-gold/80 font-semibold">invite-only</span>.<br />
            Accounts are created by the dojo — not open for public registration.
          </p>
          <p className="text-xs text-foreground/40 mb-4">
            Interested in joining? Start a conversation and we'll get you set up.
          </p>
          <button
            onClick={openChatbot}
            className="liquid-glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-gold hover:text-gold transition-colors"
          >
            <MessageCircle size={14} />
            Chat with us
          </button>
        </div>

        <Link to="/" className="block mt-5 text-center text-sm text-foreground/40 hover:text-foreground/70 transition-colors">
          ← Back to website
        </Link>
      </div>
    </div>
  )
}
