import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
    Search, Filter, Upload, Download, MoreHorizontal,
    Mail, Building, MapPin, ExternalLink, CheckSquare,
    Megaphone, Loader2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import type { Lead } from '@/types/database'

export function Leads() {
    const [leads, setLeads] = useState<Lead[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedLeads, setSelectedLeads] = useState<string[]>([])

    useEffect(() => {
        fetchLeads()
    }, [])

    const fetchLeads = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('leads')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setLeads(data || [])
        } catch (error) {
            console.error('Error fetching leads:', error)
        } finally {
            setLoading(false)
        }
    }

    const toggleLead = (id: string) => {
        setSelectedLeads(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const toggleAll = () => {
        setSelectedLeads(prev =>
            prev.length === leads.length ? [] : leads.map(l => l.id)
        )
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Leads</h1>
                    <p className="text-slate-500 text-sm mt-1">
                        {loading ? 'Loading leads...' : `${leads.length} total leads in your database`}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" icon={<Upload size={18} />}>Import</Button>
                    <Link to="/leads/search">
                        <Button icon={<Search size={18} />}>Find Leads</Button>
                    </Link>
                </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-xl shadow-slate-200/50">
                <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative flex-1 max-w-md">
                            <Input placeholder="Search your leads..." className="pl-10 h-11" />
                            <Search className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                        </div>
                        <Button variant="outline" icon={<Filter size={18} />} className="h-11">Filters</Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="neutral" className="px-3 py-1">{selectedLeads.length} selected</Badge>
                        <Button variant="outline" size="sm" icon={<Download size={14} />} disabled={selectedLeads.length === 0}>Export</Button>
                        <Button variant="outline" size="sm" icon={<MoreHorizontal size={14} />} />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="animate-spin text-sky-500" size={40} />
                            <p className="text-slate-400 text-sm">Syncing with Supabase...</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-6 py-4 w-10">
                                        <button
                                            onClick={toggleAll}
                                            className={`w-5 h-5 rounded border-2 transition-colors flex items-center justify-center
                                                ${leads.length > 0 && selectedLeads.length === leads.length
                                                    ? 'bg-sky-500 border-sky-500 text-white'
                                                    : 'border-slate-300 hover:border-sky-400'}`}
                                        >
                                            {leads.length > 0 && selectedLeads.length === leads.length && <CheckSquare size={14} />}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Lead</th>
                                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Company</th>
                                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Location</th>
                                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Source</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {leads.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center gap-2">
                                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                                                    <Search size={32} />
                                                </div>
                                                <p className="text-slate-500 font-medium">No leads found</p>
                                                <p className="text-slate-400 text-sm">Try finding new leads or importing your list.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : leads.map((lead) => (
                                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => toggleLead(lead.id)}
                                                className={`w-5 h-5 rounded border-2 transition-colors flex items-center justify-center
                                                    ${selectedLeads.includes(lead.id)
                                                        ? 'bg-sky-500 border-sky-500 text-white'
                                                        : 'border-slate-300 hover:border-sky-400'}`}
                                            >
                                                {selectedLeads.includes(lead.id) && <CheckSquare size={14} />}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                                                    {lead.first_name?.[0]}{lead.last_name?.[0]}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900">{lead.first_name} {lead.last_name}</p>
                                                    <p className="text-xs text-slate-500">{lead.title}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Building size={14} className="text-slate-400" />
                                                <span className="text-sm text-slate-600">{lead.company}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} className="text-slate-400" />
                                                <span className="text-sm text-slate-600">{lead.location}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant="neutral" className="capitalize">{lead.source}</Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="sm" icon={<Mail size={16} />} />
                                                <Button variant="ghost" size="sm" icon={<Megaphone size={16} />} />
                                                <Button variant="ghost" size="sm" icon={<ExternalLink size={16} />} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    )
}
