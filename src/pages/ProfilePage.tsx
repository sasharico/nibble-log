import { useState, useEffect } from 'react'
import { Loader2, LogOut, User, Target, CheckCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'

export function ProfilePage() {
  const { user, profile, updateProfile, signOut } = useAuth()

  const [name, setName] = useState(profile?.name ?? '')
  const [goal, setGoal] = useState(String(profile?.daily_calorie_goal ?? 2000))
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    if (profile) {
      setName(profile.name ?? '')
      setGoal(String(profile.daily_calorie_goal))
    }
  }, [profile])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const goalNum = parseInt(goal, 10)
    if (isNaN(goalNum) || goalNum < 100 || goalNum > 10000) {
      setSaveError('Please enter a calorie goal between 100 and 10,000.')
      return
    }
    setSaving(true)
    setSaveError(null)
    setSaved(false)
    try {
      await updateProfile({ name: name.trim() || null, daily_calorie_goal: goalNum })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err: any) {
      setSaveError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleSignOut = async () => {
    setLoggingOut(true)
    try {
      await signOut()
    } catch {
      setLoggingOut(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-hunter">Profile</h1>
        <p className="font-dm-sans text-base text-gray-500 mt-2">Manage your account and goals</p>
      </div>

      {/* Avatar card */}
      <div className="bg-white rounded-3xl shadow-card p-8 flex items-center gap-5">
        <div className="w-20 h-20 rounded-full bg-sage flex items-center justify-center shrink-0 shadow-btn">
          <span className="text-white text-3xl font-bold font-playfair">
            {name ? name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() ?? 'U'}
          </span>
        </div>
        <div>
          <p className="font-playfair text-2xl font-semibold text-hunter leading-tight">
            {name || 'Your Name'}
          </p>
          <p className="font-dm-sans text-base text-gray-400 mt-0.5">{user?.email}</p>
        </div>
      </div>

      {/* Edit form */}
      <div className="bg-white rounded-3xl shadow-card p-8">
        <h2 className="font-playfair text-2xl font-semibold text-hunter mb-6">Edit Details</h2>
        <form onSubmit={handleSave} className="flex flex-col gap-6">
          <div>
            <Label htmlFor="profile-name" className="mb-2 flex items-center gap-2 text-base">
              <User size={15} />
              Full name
            </Label>
            <Input
              id="profile-name"
              placeholder="Jane Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="calorie-goal" className="mb-2 flex items-center gap-2 text-base">
              <Target size={15} />
              Daily calorie goal
            </Label>
            <Input
              id="calorie-goal"
              type="number"
              min="100"
              max="10000"
              step="50"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              required
            />
            <p className="text-sm text-gray-400 font-dm-sans mt-1.5">
              Recommended: 1,500–2,500 kcal for most adults.
            </p>
          </div>

          {saveError && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3">
              <p className="text-base text-brick font-dm-sans">{saveError}</p>
            </div>
          )}
          {saved && (
            <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 flex items-center gap-2">
              <CheckCircle size={18} className="text-sage" />
              <p className="text-base text-sage font-dm-sans font-medium">Saved successfully!</p>
            </div>
          )}

          <Button type="submit" size="lg" disabled={saving}>
            {saving ? (
              <><Loader2 size={16} className="animate-spin" /> Saving…</>
            ) : (
              'Save changes'
            )}
          </Button>
        </form>
      </div>

      {/* Account */}
      <div className="bg-white rounded-3xl shadow-card p-8">
        <h2 className="font-playfair text-2xl font-semibold text-hunter mb-2">Account</h2>
        <p className="text-base font-dm-sans text-gray-400 mb-6">
          Signed in as <span className="font-medium text-hunter">{user?.email}</span>
        </p>
        <Button
          variant="destructive"
          size="lg"
          onClick={handleSignOut}
          disabled={loggingOut}
          className="flex items-center gap-2"
        >
          {loggingOut ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <LogOut size={16} />
          )}
          Sign out
        </Button>
      </div>
    </div>
  )
}
