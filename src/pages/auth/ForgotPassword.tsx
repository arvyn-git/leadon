import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Key, ArrowLeft, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export function ForgotPassword() {
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        // Mock API call
        setTimeout(() => {
            setLoading(false)
            setSent(true)
        }, 1500)
    }

    if (sent) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
                <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 text-center animate-fade-in">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Send size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-3">Check your email</h1>
                    <p className="text-slate-500 text-sm mb-8">
                        We've sent password reset instructions to your email address.
                    </p>
                    <Link to="/login">
                        <Button className="w-full">Back to Login</Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
            <div className="max-w-md w-full animate-fade-in">
                <Link to="/login" className="inline-flex items-center gap-2 text-slate-500 hover:text-sky-600 transition-colors mb-8 text-sm group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Login
                </Link>

                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50">
                    <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center mb-6">
                        <Key size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Forgot Password?</h1>
                    <p className="text-slate-500 text-sm mb-8">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="name@company.com"
                            icon={<Mail size={16} />}
                            required
                        />
                        <Button
                            className="w-full"
                            loading={loading}
                        >
                            Send Reset Link
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}
