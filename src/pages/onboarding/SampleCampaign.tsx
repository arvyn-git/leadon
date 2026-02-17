import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { CheckCircle2, Sparkles, Rocket, ArrowLeft } from 'lucide-react'

export function SampleCampaign() {
    const navigate = useNavigate()

    return (
        <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle2 size={40} className="text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">You're all set! 🎉</h2>
            <p className="text-slate-500 mb-8">
                We've created a sample campaign for you. You can explore it or start your first real campaign.
            </p>
            <div className="space-y-3 text-left bg-slate-50 rounded-xl p-4 mb-8">
                <div className="flex items-center gap-3">
                    <Sparkles size={16} className="text-sky-500" />
                    <span className="text-sm text-slate-600">Sample campaign with 10 demo leads created</span>
                </div>
                <div className="flex items-center gap-3">
                    <Sparkles size={16} className="text-sky-500" />
                    <span className="text-sm text-slate-600">3-step AI email sequence pre-populated</span>
                </div>
                <div className="flex items-center gap-3">
                    <Sparkles size={16} className="text-sky-500" />
                    <span className="text-sm text-slate-600">Analytics dashboard ready to track results</span>
                </div>
            </div>
            <div className="flex gap-3">
                <Button variant="ghost" onClick={() => navigate('/onboarding/value-prop')} icon={<ArrowLeft size={16} />}>
                    Back
                </Button>
                <Button className="flex-1" onClick={() => navigate('/dashboard')} size="lg" icon={<Rocket size={18} />}>
                    Go to Dashboard
                </Button>
            </div>
        </div>
    )
}
