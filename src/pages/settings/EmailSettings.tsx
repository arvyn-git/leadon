import { ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function EmailSettings() {
    const providers = [
        { name: 'Gmail', desc: 'Connect via Google OAuth', icon: '📧', connected: true },
        { name: 'Outlook', desc: 'Connect via Microsoft OAuth', icon: '📬', connected: false },
        { name: 'SMTP', desc: 'Custom SMTP server', icon: '⚙️', connected: false },
    ]

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Email Provider</h2>
                <p className="text-sm text-slate-500">Connect the account you want to send emails from.</p>
            </div>

            <div className="space-y-4">
                {providers.map((p) => (
                    <div
                        key={p.name}
                        className={`flex items-center justify-between p-5 rounded-2xl border transition-all duration-200 ${p.connected ? 'border-sky-200 bg-sky-50 shadow-sm' : 'border-slate-100 hover:border-slate-200'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <span className="text-3xl">{p.icon}</span>
                            <div>
                                <p className="font-bold text-slate-900 text-sm flex items-center gap-2">
                                    {p.name}
                                    {p.connected && <CheckCircle2 size={14} className="text-emerald-500" />}
                                </p>
                                <p className="text-xs text-slate-500">{p.desc}</p>
                            </div>
                        </div>
                        {p.connected ? (
                            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-rose-500">Disconnect</Button>
                        ) : (
                            <Button size="sm" variant="outline" icon={<ExternalLink size={12} />}>
                                Connect
                            </Button>
                        )}
                    </div>
                ))}
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
                <AlertCircle size={18} className="text-amber-600 shrink-0" />
                <p className="text-xs text-amber-700 leading-relaxed">
                    Connecting your provider directly ensures high deliverability and allows us to track replies in real-time.
                </p>
            </div>
        </div>
    )
}
