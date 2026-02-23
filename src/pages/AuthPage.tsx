import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Loader2, Mail, Lock, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'

export function AuthPage() {
  const { user, signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  if (user) return <Navigate to="/" replace />

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMsg(null)
    setLoading(true)
    try {
      if (mode === 'login') {
        await signIn(email, password)
      } else {
        await signUp(email, password, name)
        setSuccessMsg('Account created! Check your email to confirm, then log in.')
        setMode('login')
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-champagne flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-sage mx-auto flex items-center justify-center mb-4 shadow-card">
            <span className="text-white text-2xl font-bold font-playfair">N</span>
          </div>
          <h1 className="font-playfair text-3xl font-bold text-hunter">NibbleLog</h1>
          <p className="text-sm font-dm-sans text-gray-500 mt-1">Track what you eat, feel great.</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-card-lg p-7">
          {/* Toggle */}
          <div className="flex bg-champagne rounded-2xl p-1 mb-6">
            <button
              onClick={() => { setMode('login'); setError(null) }}
              className={`flex-1 py-2 rounded-xl text-sm font-dm-sans font-medium transition-all ${
                mode === 'login' ? 'bg-white text-hunter shadow-sm' : 'text-gray-400'
              }`}
            >
              Log in
            </button>
            <button
              onClick={() => { setMode('signup'); setError(null) }}
              className={`flex-1 py-2 rounded-xl text-sm font-dm-sans font-medium transition-all ${
                mode === 'signup' ? 'bg-white text-hunter shadow-sm' : 'text-gray-400'
              }`}
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === 'signup' && (
              <div>
                <Label htmlFor="name" className="mb-2 block">Full name</Label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input
                    id="name"
                    placeholder="Jane Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="email" className="mb-2 block">Email</Label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="mb-2 block">Password</Label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder={mode === 'signup' ? 'At least 6 characters' : '••••••••'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                  minLength={mode === 'signup' ? 6 : undefined}
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3">
                <p className="text-sm text-brick font-dm-sans">{error}</p>
              </div>
            )}
            {successMsg && (
              <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3">
                <p className="text-sm text-sage font-dm-sans">{successMsg}</p>
              </div>
            )}

            <Button type="submit" size="lg" className="w-full mt-1" disabled={loading}>
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> {mode === 'login' ? 'Signing in…' : 'Creating account…'}</>
              ) : (
                mode === 'login' ? 'Sign in' : 'Create account'
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-400 font-dm-sans mt-6">
          By using NibbleLog you agree to tracking your food intake.
        </p>
      </div>
    </div>
  )
}
