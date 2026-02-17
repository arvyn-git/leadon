import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Zap, Mail, Lock, User, Building, ArrowRight } from 'lucide-react'

export function Signup() {
    const navigate = useNavigate()
    const { signUp, signInWithGoogle, loading } = useAuthStore()
    const [form, setForm] = useState({
        fullName: '',
        companyName: '',
        email: '',
        password: '',
    })
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }
        const result = await signUp(form.email, form.password, form.fullName, form.companyName)
        if (result.error) {
            setError(result.error)
        } else {
            navigate('/onboarding')
        }
    }

    const updateForm = (field: string, value: string) =>
        setForm((prev) => ({ ...prev, [field]: value }))

    return (
        <div className="min-h-screen flex">
            {/* Left - Visual */}
            <div className="hidden lg:flex flex-1 bg-gradient-to-br from-sky-500 to-sky-600 items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl" />
                <div className="relative text-center text-white max-w-md">
                    <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Zap size={40} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Your first campaign in 15 minutes</h2>
                    <p className="text-sky-100 text-lg leading-relaxed">
                        Set up once, let AI do the rest. Discover leads, personalize emails, and book meetings — all on autopilot.
                    </p>
                    <div className="mt-10 grid grid-cols-3 gap-4 text-center">
                        <div><p className="text-2xl font-bold">500+</p><p className="text-xs text-sky-200">Free Leads</p></div>
                        <div><p className="text-2xl font-bold">100</p><p className="text-xs text-sky-200">AI Credits</p></div>
                        <div><p className="text-2xl font-bold">7</p><p className="text-xs text-sky-200">Day Trial</p></div>
                    </div>
                </div>
            </div>

            {/* Right - Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    <Link to="/" className="flex items-center gap-3 mb-10">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-lg shadow-sky-500/25">
                            <Zap size={20} className="text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">Leadmaxer</span>
                    </Link>

                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Create your account</h1>
                    <p className="text-slate-500 mb-8">Start your free 7-day trial. No credit card required.</p>

                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                placeholder="John Doe"
                                value={form.fullName}
                                onChange={(e) => updateForm('fullName', e.target.value)}
                                icon={<User size={16} />}
                                required
                            />
                            <Input
                                label="Company"
                                placeholder="Acme Inc"
                                value={form.companyName}
                                onChange={(e) => updateForm('companyName', e.target.value)}
                                icon={<Building size={16} />}
                            />
                        </div>
                        <Input
                            label="Email"
                            type="email"
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(e) => updateForm('email', e.target.value)}
                            icon={<Mail size={16} />}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Min 6 characters"
                            value={form.password}
                            onChange={(e) => updateForm('password', e.target.value)}
                            icon={<Lock size={16} />}
                            required
                        />

                        <Button type="submit" loading={loading} className="w-full" size="lg">
                            Create Account
                        </Button>
                    </form>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-slate-400">or sign up with</span>
                        </div>
                    </div>

                    <button
                        onClick={signInWithGoogle}
                        className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>

                    <p className="text-center text-sm text-slate-500 mt-8">
                        Already have an account?{' '}
                        <Link to="/login" className="text-sky-600 hover:text-sky-700 font-semibold">
                            Sign in <ArrowRight size={12} className="inline" />
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
