import {
    Users, Zap, Search, MoreHorizontal,
    TrendingUp, Database, Activity, RefreshCcw,
    UserCheck, UserMinus, ShieldAlert, ShieldCheck
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'

const mockUsers = [
    { id: '1', name: 'James Wilson', email: 'james@cloudscale.io', role: 'Admin', plan: 'Enterprise', status: 'active', registered: '2026-01-12' },
    { id: '2', name: 'Sarah Chen', email: 'sarah@growthflow.io', role: 'User', plan: 'Pro', status: 'active', registered: '2026-02-05' },
    { id: '3', name: 'Robert Chang', email: 'robert@healthpulse.com', role: 'User', plan: 'Free', status: 'suspended', registered: '2025-11-20' },
    { id: '4', name: 'Elena Rodriguez', email: 'elena@fintech.co', role: 'User', plan: 'Pro', status: 'active', registered: '2026-02-14' },
]

export function Admin() {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        Leadmaxer Admin <ShieldCheck className="text-sky-500" />
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Global platform oversight and user management.</p>
                </div>
                <Button variant="outline" size="sm" icon={<RefreshCcw size={14} />}>Sync System</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total MRR', value: '$24,450', change: '+18%', icon: TrendingUp, color: 'text-emerald-500' },
                    { label: 'Active Users', value: '1,240', change: '+5%', icon: Users, color: 'text-sky-500' },
                    { label: 'DB Load', value: '12%', change: 'Normal', icon: Database, color: 'text-violet-500' },
                    { label: 'Active Campaigns', value: '892', change: '+24', icon: Activity, color: 'text-amber-500' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <stat.icon size={20} className={stat.color} />
                            <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">{stat.change}</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                        <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-xl shadow-slate-200/50">
                <div className="p-6 border-b border-slate-50 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <h3 className="font-bold text-slate-900">User Management</h3>
                        <Badge variant="neutral">{mockUsers.length} total</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Input placeholder="Search users..." className="pl-10 h-10 w-64" />
                            <Search className="absolute left-3.5 top-3 text-slate-400" size={14} />
                        </div>
                        <Button size="sm" icon={<Zap size={14} />}>Export</Button>
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-slate-50/50">
                        <tr>
                            <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">User</th>
                            <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Plan</th>
                            <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Registered</th>
                            <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {mockUsers.map(user => (
                            <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                                            {user.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{user.name}</p>
                                            <p className="text-xs text-slate-500">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant={user.plan === 'Enterprise' ? 'default' : user.plan === 'Pro' ? 'default' : 'neutral'}>
                                        {user.plan}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">{user.registered}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                        <span className="text-xs font-medium text-slate-600 capitalize">{user.status}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button title="Impersonate" className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-all">
                                            <UserCheck size={16} />
                                        </button>
                                        {user.status === 'active' ? (
                                            <button title="Suspend" className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                                                <UserMinus size={16} />
                                            </button>
                                        ) : (
                                            <button title="Delete" className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                                                <ShieldAlert size={16} />
                                            </button>
                                        )}
                                        <Button variant="ghost" className="p-2 h-auto text-slate-400">
                                            <MoreHorizontal size={16} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
