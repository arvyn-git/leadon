import { CheckCircle2, Zap, Star, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const tiers = [
    {
        name: 'Starter',
        price: 0,
        description: 'Perfect for freelancers just starting out.',
        features: [
            '50 leads / month',
            '1 active campaign',
            'Basic email templates',
            'Community support'
        ],
        cta: 'Start Free',
        popular: false
    },
    {
        name: 'Pro',
        price: 49,
        description: 'Best for growing solo-entrepreneurs.',
        features: [
            '500 leads / month',
            '5 active campaigns',
            'AI writing assistant',
            'Advanced analytics',
            'Priority support'
        ],
        cta: 'Go Pro',
        popular: true
    },
    {
        name: 'Agency',
        price: 199,
        description: 'For high-volume outreach teams.',
        features: [
            'Unlimited leads',
            'Unlimited campaigns',
            'Team collaboration',
            'White-label reports',
            'Dedicated manager',
            'Custom integrations'
        ],
        cta: 'Contact Sales',
        popular: false
    }
]

export function Pricing() {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Simple, Transparent Pricing</h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">Choose the plan that fits your growth stage. No hidden fees.</p>

                {/* Toggle */}
                <div className="flex items-center justify-center gap-4 mb-16">
                    <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-slate-900' : 'text-slate-500'}`}>Monthly</span>
                    <button
                        onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                        className="w-12 h-6 rounded-full bg-sky-100 p-1 relative transition-colors cursor-pointer"
                    >
                        <div className={`w-4 h-4 rounded-full bg-sky-500 transition-transform ${billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                    <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-slate-900' : 'text-slate-500'}`}>
                        Yearly <span className="text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full ml-1">Save 20%</span>
                    </span>
                </div>

                {/* Tiers */}
                <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`relative bg-white rounded-3xl p-8 border transition-all hover:shadow-xl ${tier.popular ? 'border-sky-400 shadow-sky-100/50 scale-105 z-10' : 'border-slate-100 shadow-slate-200/50'}`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
                                    <Star size={10} fill="currentColor" /> Most Popular
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                                <p className="text-slate-500 text-sm">{tier.description}</p>
                            </div>
                            <div className="mb-8">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-slate-900">${billingCycle === 'yearly' ? Math.floor(tier.price * 0.8) : tier.price}</span>
                                    <span className="text-slate-500">/mo</span>
                                </div>
                                {billingCycle === 'yearly' && tier.price > 0 && <p className="text-emerald-500 text-xs mt-1">Billed annually</p>}
                            </div>
                            <div className="space-y-4 mb-10">
                                {tier.features.map((feature) => (
                                    <div key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                            <Link to="/signup">
                                <Button
                                    className="w-full"
                                    variant={tier.popular ? 'primary' : 'outline'}
                                >
                                    {tier.cta}
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* Comparison Mini Section */}
            <div className="max-w-7xl mx-auto px-6 pb-20">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl border border-slate-100 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600">
                                <Shield size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">Enterprise Ready</h4>
                                <p className="text-sm text-slate-500">Need more than 10k leads? Let's talk.</p>
                            </div>
                        </div>
                        <Button variant="ghost" className="text-sky-600">Contact Sales <Zap size={14} className="ml-2" /></Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
