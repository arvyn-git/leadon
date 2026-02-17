import { Megaphone, ExternalLink, Activity, Target, Shield } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const mockCampaigns = [
    { id: '1', title: 'Q1 Tech Recruitment', owner: 'GrowthFlow', leads: 450, status: 'active', quality: '98%' },
    { id: '2', title: 'Real Estate Outreach', owner: 'SmartHomes', leads: 1200, status: 'paused', quality: '92%' },
    { id: '3', title: 'SaaS Founder GTM', owner: 'FounderFuel', leads: 320, status: 'active', quality: '99%' },
]

export function AdminCampaigns() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-sky-50 border border-sky-100 p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                        <Megaphone className="text-sky-600" size={20} />
                        <span className="text-[10px] font-bold text-sky-500 uppercase tracking-widest">Active</span>
                    </div>
                    <p className="text-2xl font-bold text-sky-900">156</p>
                    <p className="text-sm text-sky-700/60">Global Campaigns</p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                        <Target className="text-emerald-600" size={20} />
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">+12%</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-900">42,890</p>
                    <p className="text-sm text-emerald-700/60">Emails Delivered Today</p>
                </div>
                <div className="bg-violet-50 border border-violet-100 p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                        <Shield className="text-violet-600" size={20} />
                        <span className="text-[10px] font-bold text-violet-500 uppercase tracking-widest">Healthy</span>
                    </div>
                    <p className="text-2xl font-bold text-violet-900">99.4%</p>
                    <p className="text-sm text-violet-700/60">Reputation Score</p>
                </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-sm">
                <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900">Platform Campaigns</h3>
                    <Activity className="text-slate-300" size={18} />
                </div>
                <div className="divide-y divide-slate-50">
                    {mockCampaigns.map(camp => (
                        <div key={camp.id} className="p-6 hover:bg-slate-50/50 transition-all flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <Megaphone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                        {camp.title}
                                        <Badge variant={camp.status === 'active' ? 'default' : 'neutral'}>{camp.status}</Badge>
                                    </h4>
                                    <p className="text-xs text-slate-500">
                                        Owner: <span className="text-slate-900 font-medium">{camp.owner}</span> • {camp.leads} leads targeted
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Lead Quality</p>
                                    <p className="text-sm font-bold text-emerald-600">{camp.quality}</p>
                                </div>
                                <Button variant="outline" size="sm" icon={<ExternalLink size={14} />}>Monitor</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
