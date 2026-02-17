import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export function ResetPassword() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        // Mock API call
        setTimeout(() => {
            setLoading(false)
            setSuccess(true)
            setTimeout(() => navigate('/login'), 2000)
        }, 1500)
    }

    if (success) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
                <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 text-center animate-fade-in">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-3">Password Reset!</h1>
                    <p className="text-slate-500 text-sm mb-4">
                        Your password has been successfully reset. Redirecting you to login...
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
            <div className="max-w-md w-full animate-fade-in">
                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50">
                    <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center mb-6">
                        <ShieldCheck size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Set New Password</h1>
                    <p className="text-slate-500 text-sm mb-8">
                        Please choose a strong password that you haven't used before.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="New Password"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock size={16} />}
                            required
                        />
                        <Input
                            label="Confirm New Password"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock size={16} />}
                            required
                        />
                        <Button
                            className="w-full"
                            loading={loading}
                        >
                            Update Password
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}
