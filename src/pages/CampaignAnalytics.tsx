import { useParams } from 'react-router-dom'
import { Target, MessageCircle, AlertCircle, Share2, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const data = [
    { name: 'Week 1', opens: 120, replies: 12 },
    { name: 'Week 2', opens: 210, replies: 24 },
    { name: 'Week 3', opens: 180, replies: 18 },
    { name: 'Week 4', opens: 320, replies: 42 },
]

export function CampaignAnalytics() {
    const { id } = useParams()

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                        <Target size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Campaign Performance</h1>
                        <p className="text-slate-500 text-sm mt-1">ID: {id} • Active for 24 days</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" icon={<Share2 size={14} />}>Share</Button>
                    <Button variant="outline" size="sm" icon={<Download size={14} />}>Export Data</Button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-[400px]">
                    <h3 className="font-bold text-slate-900 mb-6">Open Rate Trends</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorOpens" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <Tooltip />
                            <Area type="monotone" dataKey="opens" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorOpens)" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-8 flex flex-col justify-center">
                    <div>
                        <p className="text-slate-400 text-sm uppercase tracking-wider font-bold mb-2">Health Score</p>
                        <div className="flex items-center gap-3">
                            <span className="text-4xl font-bold">94/100</span>
                            <div className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-xs font-bold">EXCELLENT</div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-400 flex items-center gap-2"><MessageCircle size={14} /> Deliverability</span>
                            <span className="text-emerald-400 font-bold">99.2%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-400 flex items-center gap-2"><AlertCircle size={14} /> Bounce Rate</span>
                            <span className="text-emerald-400 font-bold">0.8%</span>
                        </div>
                    </div>

                    <Button className="bg-white/10 hover:bg-white/20 text-white border-none w-full">Optimize Campaign</Button>
                </div>
            </div>
        </div>
    )
}
