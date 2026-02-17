import { CreditCard, Rocket, CheckCircle2, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function BillingSettings() {
    const usage = [
        { label: 'Leads', used: 1247, limit: 2000, color: 'sky' },
        { label: 'AI Personalization Credits', used: 312, limit: 500, color: 'violet' },
        { label: 'Active Campaigns', used: 4, limit: 10, color: 'emerald' },
    ]

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Billing & Plans</h2>
                <p className="text-sm text-slate-500">Manage your subscription and view usage limits.</p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-slate-900/10">
                <Zap className="absolute -right-4 -top-4 w-32 h-32 text-white/5 rotate-12" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="px-2 py-0.5 bg-sky-500/20 text-sky-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 w-fit">Current Plan</div>
                        <h3 className="text-3xl font-bold mb-1">Pro Monthly</h3>
                        <p className="text-slate-400 text-sm">$99 / month · Renews Mar 1, 2026</p>
                    </div>
                    <Button className="bg-white text-slate-900 hover:bg-slate-50" icon={<Rocket size={16} />}>Change Plan</Button>
                </div>
            </div>

            <div className="grid gap-6">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-sky-500" /> Resource Usage
                </h3>
                <div className="space-y-6">
                    {usage.map((item) => (
                        <div key={item.label}>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-600 font-medium">{item.label}</span>
                                <span className="text-slate-400">
                                    <span className="text-slate-900 font-bold">{item.used}</span> / {item.limit}
                                </span>
                            </div>
                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-50">
                                <div
                                    className={`h-full rounded-full transition-all duration-1000 ${item.used / item.limit > 0.8 ? 'bg-amber-500' : 'bg-sky-500'
                                        }`}
                                    style={{ width: `${(item.used / item.limit) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm mb-4">Payment Method</h3>
                <div className="p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-8 bg-slate-50 rounded-lg flex items-center justify-center">
                            <CreditCard size={18} className="text-slate-400" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">Visa ending in 4242</p>
                            <p className="text-xs text-slate-400">Exp: 12/28</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                </div>
            </div>
        </div>
    )
}
