import React, { useState } from 'react'
import { FiHome } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import { useAuth } from '../hooks/useAuth'

export function AuthPage() {
  const { signIn, signUp, signInWithGoogle } = useAuth()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState('')
  const [success, setSuccess] = useState('')
  const [googleLoading, setGoogleLoading] = useState(false)

  const handleSubmit = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return }
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const result = mode === 'login' ? await signIn(email, password) : await signUp(email, password)
      if (result.error) {
        setError(result.error)
      } else if (mode === 'signup') {
        setSuccess('Account created! Check your email to confirm, then log in.')
        setMode('login')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f0fdfa] flex flex-col items-center justify-center p-6" style={{ maxWidth: 480, margin: '0 auto' }}>
      {/* Logo */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[#0f766e] rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 text-white" style={{ boxShadow: 'var(--shadow-lg)' }}>
          <FiHome size={32} />
        </div>
        <h1 className="font-display text-3xl text-[#0f172a]">PhysioTrack</h1>
        <p className="text-sm text-[#475569] mt-1">Patient Manager for Physiotherapists</p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl p-6 w-full" style={{ boxShadow: 'var(--shadow-lg)' }}>
        <h2 className="font-display text-xl mb-5 text-[#0f172a]">
          {mode === 'login' ? 'Welcome back' : 'Create account'}
        </h2>

        {error && (
          <div className="bg-[#fee2e2] text-[#991b1b] text-sm px-3 py-2 rounded-lg mb-4">{error}</div>
        )}
        {success && (
          <div className="bg-[#dcfce7] text-[#166534] text-sm px-3 py-2 rounded-lg mb-4">{success}</div>
        )}

        <button
          onClick={async () => {
            setGoogleLoading(true)
            setError('')
            const result = await signInWithGoogle()
            if (result.error) {
              setError(result.error)
              setGoogleLoading(false)
            }
          }}
          disabled={googleLoading || loading}
          className="w-full py-[11px] bg-white border-[1.5px] border-[#e2e8f0] text-[#0f172a] font-semibold rounded-[10px] text-[15px] cursor-pointer transition-colors hover:bg-[#f8fafc] disabled:opacity-50 flex items-center justify-center gap-2 mb-4"
        >
          <FcGoogle size={18} />
          {googleLoading ? 'Signing in...' : 'Continue with Google'}
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-[#e2e8f0]"></div>
          <span className="text-xs text-[#94a3b8]">OR</span>
          <div className="flex-1 h-px bg-[#e2e8f0]"></div>
        </div>

        <div className="mb-3.5">
          <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wide mb-1.5">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-[11px] border-[1.5px] border-[#e2e8f0] rounded-[10px] text-[15px] font-sans outline-none focus:border-[#0f766e] transition-colors"
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>
        <div className="mb-5">
          <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wide mb-1.5">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min. 6 characters"
            className="w-full px-3.5 py-[11px] border-[1.5px] border-[#e2e8f0] rounded-[10px] text-[15px] font-sans outline-none focus:border-[#0f766e] transition-colors"
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading || googleLoading}
          className="w-full py-[11px] bg-[#0f766e] text-white font-semibold rounded-[10px] text-[15px] cursor-pointer border-none transition-colors hover:bg-[#134e4a] disabled:opacity-50"
        >
          {loading ? '...' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>

        <div className="text-center mt-4 text-sm text-[#475569]">
          {mode === 'login' ? (
            <>Don't have an account?{' '}
              <button onClick={() => { setMode('signup'); setError(''); setSuccess('') }} className="text-[#0f766e] font-semibold border-none bg-transparent cursor-pointer">
                Sign up
              </button>
            </>
          ) : (
            <>Already have an account?{' '}
              <button onClick={() => { setMode('login'); setError(''); setSuccess('') }} className="text-[#0f766e] font-semibold border-none bg-transparent cursor-pointer">
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
