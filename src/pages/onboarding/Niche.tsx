import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Briefcase, Code, ShoppingBag, Users, ArrowRight, ArrowLeft } from 'lucide-react'

const industries = [
    { value: 'saas', label: 'SaaS / Software', icon: Code },
    { value: 'agency', label: 'Agency / Consulting', icon: Briefcase },
    { value: 'ecommerce', label: 'E-Commerce', icon: ShoppingBag },
    { value: 'professional', label: 'Professional Services', icon: Users },
]

export function Niche() {
    const navigate = useNavigate()
    const [industry, setIndustry] = useState('')

    return (
        <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">What's your niche?</h2>
            <p className="text-slate-500 mb-6">This helps us tailor your outreach templates.</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
                {industries.map((ind) => (
                    <button
                        key={ind.value}
                        onClick={() => setIndustry(ind.value)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left cursor-pointer ${industry === ind.value
                            ? 'border-sky-500 bg-sky-50 shadow-lg shadow-sky-500/10'
                            : 'border-slate-100 hover:border-sky-200 hover:bg-slate-50'
                            }`}
                    >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${industry === ind.value ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-500'
                            }`}>
                            <ind.icon size={20} />
                        </div>
                        <span className={`text-sm font-medium ${industry === ind.value ? 'text-sky-700' : 'text-slate-700'
                            }`}>{ind.label}</span>
                    </button>
                ))}
            </div>
            <div className="flex gap-3">
                <Button variant="ghost" onClick={() => navigate('/onboarding/welcome')} icon={<ArrowLeft size={16} />}>
                    Back
                </Button>
                <Button
                    className="flex-1"
                    onClick={() => navigate('/onboarding/value-prop')}
                    disabled={!industry}
                    icon={<ArrowRight size={16} />}
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}
