import { CheckCircle2, AlertCircle, RefreshCcw, Activity, ShieldCheck, Zap } from 'lucide-react'

export function SystemStatus() {
    const services = [
        { name: 'API Gateway', status: 'operational', pulse: true },
        { name: 'Lead Search Engine', status: 'operational', pulse: true },
        { name: 'Email Delivery Cluster', status: 'maintenance', pulse: false },
        { name: 'AI Personalization (LLM)', status: 'operational', pulse: true },
        { name: 'Dashboard Analytics', status: 'operational', pulse: true },
    ]

    return (
        <div className="max-w-4xl mx-auto space-y-12 animate-fade-in py-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        System Status <Activity className="text-emerald-500 animate-pulse" />
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Real-time health of Leadmaxer infrastructure.</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                    <RefreshCcw size={12} className="animate-spin-slow" /> Updated 2m ago
                </div>
            </div>

            <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[32px] flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-50">
                        <ShieldCheck size={28} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-emerald-900">All Systems Functional</h2>
                        <p className="text-sm text-emerald-700 opacity-80">We are currently operating at peak efficiency across all regions.</p>
                    </div>
                </div>
                <div className="text-2xl font-black text-emerald-900/20 tracking-tighter">99.98%</div>
            </div>

            <div className="grid gap-4">
                {services.map((service) => (
                    <div key={service.name} className="bg-white border border-slate-100 p-6 rounded-2xl flex items-center justify-between group hover:border-slate-200 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Zap size={18} className={service.status === 'operational' ? 'text-sky-500' : 'text-amber-500'} />
                                {service.pulse && (
                                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
                                    </span>
                                )}
                            </div>
                            <span className="font-bold text-slate-900">{service.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-bold uppercase tracking-widest ${service.status === 'operational' ? 'text-emerald-500' : 'text-amber-500'
                                }`}>
                                {service.status}
                            </span>
                            {service.status === 'operational' ? (
                                <CheckCircle2 size={18} className="text-emerald-500" />
                            ) : (
                                <AlertCircle size={18} className="text-amber-500" />
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 space-y-6">
                <h3 className="font-bold text-slate-900">Incident History (Past 7 Days)</h3>
                <div className="space-y-4">
                    {[1, 2].map(i => (
                        <div key={i} className="flex gap-4 group">
                            <div className="w-1 h-full bg-slate-200 group-hover:bg-sky-400 transition-colors rounded-full" />
                            <div className="pb-4">
                                <p className="text-xs font-bold text-slate-400 mb-1">Feb {14 - i}, 2026</p>
                                <p className="text-sm text-slate-600 font-medium">No incidents reported.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
