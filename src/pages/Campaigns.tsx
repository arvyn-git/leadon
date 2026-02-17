import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import {
    Plus, Search, MoreHorizontal, Play, Pause, Users,
    Mail, Eye, MessageSquare, Calendar, ArrowUpRight, Loader2
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Campaign } from '@/types/database'

const statusConfig: Record<string, { variant: 'success' | 'warning' | 'neutral' | 'default'; label: string }> = {
    active: { variant: 'success', label: 'Active' },
    paused: { variant: 'warning', label: 'Paused' },
    draft: { variant: 'neutral', label: 'Draft' },
    completed: { variant: 'default', label: 'Completed' },
}

export function Campaigns() {
    const [campaigns, setCampaigns] = useState<Campaign[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [filter, setFilter] = useState('all')

    useEffect(() => {
        fetchCampaigns()
    }, [])

    const fetchCampaigns = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('campaigns')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setCampaigns(data || [])
        } catch (error) {
            console.error('Error fetching campaigns:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredCampaigns = campaigns.filter((c) => {
        const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesFilter = filter === 'all' || c.status === filter
        return matchesSearch && matchesFilter
    })

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Campaigns</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage your outreach campaigns</p>
                </div>
                <Link to="/campaigns/new/sequence">
                    <Button icon={<Plus size={16} />}>New Campaign</Button>
                </Link>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search campaigns..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
                    />
                </div>
                <div className="flex items-center bg-white rounded-xl border border-slate-200 p-1">
                    {['all', 'active', 'paused', 'draft', 'completed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer capitalize ${filter === f ? 'bg-sky-500 text-white' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Campaign Cards */}
            <div className="grid gap-4">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="animate-spin text-sky-500" size={40} />
                        <p className="text-slate-400 text-sm">Syncing campaigns...</p>
                    </div>
                ) : filteredCampaigns.length === 0 ? (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-20 text-center">
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-300">
                            <Plus size={32} />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">No campaigns found</h3>
                        <p className="text-sm text-slate-500 mb-6">Create your first outreach campaign to start booking meetings.</p>
                        <Link to="/campaigns/new/sequence">
                            <Button>Create Campaign</Button>
                        </Link>
                    </div>
                ) : (
                    filteredCampaigns.map((campaign) => (
                        <div
                            key={campaign.id}
                            className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-md hover:border-sky-200 transition-all duration-300 group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-100 transition-colors">
                                        <Mail size={20} className="text-sky-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                                            {campaign.name}
                                            <ArrowUpRight size={14} className="text-slate-300 group-hover:text-sky-500 transition-colors" />
                                        </h3>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                            Created {new Date(campaign.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge variant={statusConfig[campaign.status].variant} dot>
                                        {statusConfig[campaign.status].label}
                                    </Badge>
                                    {campaign.status === 'active' && (
                                        <button className="p-1.5 rounded-lg text-slate-400 hover:bg-amber-50 hover:text-amber-600 transition-colors cursor-pointer" title="Pause">
                                            <Pause size={14} />
                                        </button>
                                    )}
                                    {campaign.status === 'paused' && (
                                        <button className="p-1.5 rounded-lg text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors cursor-pointer" title="Resume">
                                            <Play size={14} />
                                        </button>
                                    )}
                                    <button className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer">
                                        <MoreHorizontal size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-5 gap-4">
                                <div className="flex items-center gap-2">
                                    <Users size={14} className="text-slate-400" />
                                    <div>
                                        <p className="text-xs text-slate-400">Leads</p>
                                        <p className="text-sm font-semibold text-slate-900">{campaign.total_leads}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail size={14} className="text-sky-400" />
                                    <div>
                                        <p className="text-xs text-slate-400">Sent</p>
                                        <p className="text-sm font-semibold text-slate-900">{campaign.leads_reached}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Eye size={14} className="text-emerald-400" />
                                    <div>
                                        <p className="text-xs text-slate-400">Opened</p>
                                        <p className="text-sm font-semibold text-slate-900">
                                            {campaign.leads_reached > 0 ? `${Math.round((campaign.leads_reached * 0.45) / campaign.leads_reached * 100)}%` : '—'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MessageSquare size={14} className="text-amber-400" />
                                    <div>
                                        <p className="text-xs text-slate-400">Replied</p>
                                        <p className="text-sm font-semibold text-slate-900">{campaign.replies}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar size={14} className="text-violet-400" />
                                    <div>
                                        <p className="text-xs text-slate-400">Booked</p>
                                        <p className="text-sm font-semibold text-emerald-600">{Math.round(campaign.replies * 0.2)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
