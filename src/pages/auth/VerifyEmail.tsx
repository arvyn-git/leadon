import { Mail, CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export function VerifyEmail() {
    const [sent, setSent] = useState(false)

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
            <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 text-center animate-fade-in">
                <div className="w-16 h-16 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Mail size={32} />
                </div>

                <h1 className="text-2xl font-bold text-slate-900 mb-3">Check your inbox</h1>
                <p className="text-slate-500 text-sm mb-8">
                    We've sent a verification link to your email address. Please click the link to activate your account.
                </p>

                <div className="bg-slate-50 rounded-2xl p-4 mb-8 text-left space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-600">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        Account created successfully
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-200 border-t-sky-500 animate-spin" />
                        Awaiting email verification
                    </div>
                </div>

                <div className="space-y-4">
                    <Button
                        onClick={() => { setSent(true); setTimeout(() => setSent(false), 3000) }}
                        className="w-full"
                        disabled={sent}
                    >
                        {sent ? 'Sent!' : 'Resend Verification Email'}
                    </Button>
                    <Link to="/login" className="block text-sm text-slate-500 hover:text-sky-600 transition-colors">
                        Back to Login
                    </Link>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100">
                    <Link to="/support" className="text-xs text-slate-400 flex items-center justify-center gap-1 hover:text-slate-600 transition-colors">
                        Having trouble? Contact Support <ArrowRight size={10} />
                    </Link>
                </div>
            </div>
        </div>
    )
}
