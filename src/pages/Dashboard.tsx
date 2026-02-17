import { MetricCard } from '@/components/ui/MetricCard'
import { Badge } from '@/components/ui/Badge'
import { Mail, MousePointerClick, MessageSquare, Calendar, TrendingUp, ArrowUpRight } from 'lucide-react'
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, PieChart, Pie, Cell
} from 'recharts'

const areaData = [
    { name: 'Mon', sent: 120, opened: 56, replied: 14 },
    { name: 'Tue', sent: 150, opened: 72, replied: 18 },
    { name: 'Wed', sent: 180, opened: 95, replied: 24 },
    { name: 'Thu', sent: 140, opened: 68, replied: 20 },
    { name: 'Fri', sent: 200, opened: 110, replied: 32 },
    { name: 'Sat', sent: 80, opened: 38, replied: 8 },
    { name: 'Sun', sent: 60, opened: 28, replied: 6 },
]

const barData = [
    { name: 'Q1 Outreach', sent: 450, replied: 58 },
    { name: 'Agency Leads', sent: 320, replied: 45 },
    { name: 'SaaS Founders', sent: 280, replied: 62 },
    { name: 'Consultants', sent: 190, replied: 34 },
]

const pieData = [
    { name: 'Interested', value: 42, color: '#10b981' },
    { name: 'Neutral', value: 28, color: '#f59e0b' },
    { name: 'Not Interested', value: 20, color: '#f43f5e' },
    { name: 'OOO', value: 10, color: '#94a3b8' },
]

const recentActivity = [
    { type: 'reply', lead: 'Sarah Chen', company: 'GrowthFlow', action: 'replied to your email', time: '5 min ago', sentiment: 'interested' },
    { type: 'open', lead: 'Marcus Johnson', company: 'TechCorp', action: 'opened your email', time: '12 min ago', sentiment: '' },
    { type: 'meeting', lead: 'Priya Patel', company: 'DigitalEdge', action: 'booked a meeting', time: '1 hour ago', sentiment: '' },
    { type: 'reply', lead: 'Alex Rivera', company: 'Innovate Inc', action: 'replied to your email', time: '2 hours ago', sentiment: 'neutral' },
    { type: 'sent', lead: 'Emily Watson', company: 'ScaleUp Co', action: 'received your follow-up', time: '3 hours ago', sentiment: '' },
]

const campaigns = [
    { name: 'Q1 SaaS Outreach', status: 'active', sent: 450, opened: 210, replied: 58, booked: 12 },
    { name: 'Agency Leads Feb', status: 'active', sent: 320, opened: 145, replied: 45, booked: 8 },
    { name: 'Freelancer Funnel', status: 'paused', sent: 180, opened: 82, replied: 22, booked: 4 },
    { name: 'Enterprise Pilot', status: 'draft', sent: 0, opened: 0, replied: 0, booked: 0 },
]

const statusColors: Record<string, 'success' | 'warning' | 'neutral' | 'default'> = {
    active: 'success',
    paused: 'warning',
    draft: 'neutral',
    completed: 'default',
}

export function Dashboard() {
    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500 text-sm mt-1">Welcome back! Here's your outreach performance.</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-100">
                    <Calendar size={14} />
                    Last 7 days
                </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Emails Sent"
                    value="2,847"
                    icon={<Mail size={22} />}
                    trend="+12.5%"
                    trendDirection="up"
                    color="sky"
                />
                <MetricCard
                    title="Open Rate"
                    value="47.2%"
                    icon={<MousePointerClick size={22} />}
                    trend="+3.1%"
                    trendDirection="up"
                    color="emerald"
                />
                <MetricCard
                    title="Reply Rate"
                    value="12.8%"
                    icon={<MessageSquare size={22} />}
                    trend="-0.4%"
                    trendDirection="down"
                    color="amber"
                />
                <MetricCard
                    title="Meetings Booked"
                    value="34"
                    icon={<Calendar size={22} />}
                    trend="+8"
                    trendDirection="up"
                    color="violet"
                />
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Email Activity Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-slate-900">Email Activity</h3>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <div className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Sent
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Opened
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Replied
                            </div>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={areaData}>
                            <defs>
                                <linearGradient id="sentGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="openGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: '1px solid #e2e8f0',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                }}
                            />
                            <Area type="monotone" dataKey="sent" stroke="#0ea5e9" fill="url(#sentGrad)" strokeWidth={2} />
                            <Area type="monotone" dataKey="opened" stroke="#10b981" fill="url(#openGrad)" strokeWidth={2} />
                            <Area type="monotone" dataKey="replied" stroke="#f59e0b" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Reply Sentiment */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <h3 className="font-semibold text-slate-900 mb-6">Reply Sentiment</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                                {pieData.map((entry, i) => (
                                    <Cell key={i} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-4">
                        {pieData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-slate-600">{item.name}</span>
                                </div>
                                <span className="font-medium text-slate-900">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Campaign Performance + Recent Activity */}
            <div className="grid lg:grid-cols-5 gap-6">
                {/* Campaign Comparison */}
                <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-slate-100">
                    <h3 className="font-semibold text-slate-900 mb-6">Campaign Performance</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={barData} barGap={8}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                            <Bar dataKey="sent" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="replied" fill="#10b981" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-900">Recent Activity</h3>
                        <TrendingUp size={16} className="text-sky-500" />
                    </div>
                    <div className="space-y-4">
                        {recentActivity.map((a, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${a.type === 'meeting' ? 'bg-emerald-100 text-emerald-600' :
                                        a.type === 'reply' ? 'bg-sky-100 text-sky-600' :
                                            'bg-slate-100 text-slate-500'
                                    }`}>
                                    {a.type === 'meeting' ? <Calendar size={14} /> :
                                        a.type === 'reply' ? <MessageSquare size={14} /> :
                                            <Mail size={14} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-slate-700">
                                        <span className="font-medium">{a.lead}</span>
                                        <span className="text-slate-400"> at {a.company}</span>
                                    </p>
                                    <p className="text-xs text-slate-400">{a.action} · {a.time}</p>
                                </div>
                                {a.sentiment && (
                                    <Badge variant={a.sentiment === 'interested' ? 'success' : 'warning'}>
                                        {a.sentiment}
                                    </Badge>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Campaign Table */}
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <div className="flex items-center justify-between p-6 pb-0">
                    <h3 className="font-semibold text-slate-900">Active Campaigns</h3>
                    <button className="text-sm text-sky-600 hover:text-sky-700 font-medium flex items-center gap-1 cursor-pointer">
                        View All <ArrowUpRight size={14} />
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Campaign</th>
                                <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Status</th>
                                <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Sent</th>
                                <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Opened</th>
                                <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Replied</th>
                                <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Booked</th>
                            </tr>
                        </thead>
                        <tbody>
                            {campaigns.map((c, i) => (
                                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900 text-sm">{c.name}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={statusColors[c.status]} dot>{c.status}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{c.sent.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{c.opened.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{c.replied}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-emerald-600">{c.booked}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
