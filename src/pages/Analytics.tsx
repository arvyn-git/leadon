import { BarChart3, TrendingUp, Users, MousePointer2, Mail, MessageSquare } from 'lucide-react'
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts'

const data = [
    { name: 'Mon', sent: 400, opened: 240, replied: 24 },
    { name: 'Tue', sent: 300, opened: 198, replied: 18 },
    { name: 'Wed', sent: 200, opened: 98, replied: 10 },
    { name: 'Thu', sent: 278, opened: 190, replied: 28 },
    { name: 'Fri', sent: 189, opened: 48, replied: 5 },
    { name: 'Sat', sent: 239, opened: 38, replied: 2 },
    { name: 'Sun', sent: 349, opened: 43, replied: 8 },
]

export function GlobalAnalytics() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
                    <p className="text-slate-500 text-sm mt-1">Global performance overview across all campaigns</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Sent', value: '1,450', change: '+12%', icon: Mail, color: 'text-sky-500' },
                    { label: 'Avg Open Rate', value: '42.8%', change: '+5%', icon: MousePointer2, color: 'text-emerald-500' },
                    { label: 'Avg Reply Rate', value: '8.4%', change: '-2%', icon: MessageSquare, color: 'text-amber-500' },
                    { label: 'Meetings Booked', value: '12', change: '+3', icon: Users, color: 'text-violet-500' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <stat.icon size={20} className={stat.color} />
                            <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                        <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-[400px]">
                    <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <TrendingUp size={18} className="text-sky-500" /> Engagement Over Time
                    </h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line type="monotone" dataKey="opened" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, fill: '#0ea5e9' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="sent" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-[400px]">
                    <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <BarChart3 size={18} className="text-emerald-500" /> Replies by Day
                    </h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <Tooltip
                                cursor={{ fill: '#f8fafc' }}
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="replied" fill="#10b981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
