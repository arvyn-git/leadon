import {
    Users, TrendingUp, Database, Activity
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function AdminDashboard() {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total MRR', value: '$24,450', change: '+18%', icon: TrendingUp, color: 'text-emerald-500' },
                    { label: 'Active Users', value: '1,240', change: '+5%', icon: Users, color: 'text-sky-500' },
                    { label: 'DB Load', value: '12%', change: 'Normal', icon: Database, color: 'text-violet-500' },
                    { label: 'Active Campaigns', value: '892', change: '+24', icon: Activity, color: 'text-amber-500' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <stat.icon size={20} className={stat.color} />
                            <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">{stat.change}</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                        <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-6">Real-time Platform Activity</h3>
                <div className="space-y-6">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                                    {String.fromCharCode(64 + i)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">User_{i} launched a new campaign</p>
                                    <p className="text-xs text-slate-500">{i}0 leads targeted • 2 minutes ago</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="sm">View</Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
