import { Zap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'

export function Welcome() {
    const navigate = useNavigate()

    return (
        <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-xl shadow-sky-500/25 animate-float">
                <Zap size={36} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-3">Welcome to Leadmaxer</h1>
            <p className="text-slate-500 text-lg mb-2">Launch your first campaign in 10 minutes</p>
            <p className="text-slate-400 text-sm mb-8">Let's set up your account so we can personalize your experience.</p>
            <Button size="lg" onClick={() => navigate('/onboarding/niche')} icon={<ArrowRight size={18} />} className="w-full">
                Get Started
            </Button>
            <button onClick={() => navigate('/dashboard')} className="mt-4 text-sm text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                Skip for now
            </button>
        </div>
    )
}
