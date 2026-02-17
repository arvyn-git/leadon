import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import {
    Search, Filter, MapPin, Briefcase, UserPlus,
    Sparkles, ShieldCheck, Zap, CheckCircle2
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/authStore'

const mockSearchResults = [
    { id: 's1', name: 'James Wilson', firstName: 'James', lastName: 'Wilson', company: 'CloudScale', title: 'Director of Engineering', location: 'San Jose, CA', industry: 'SaaS', email: 'james@cloudscale.com' },
    { id: 's2', name: 'Elena Rodriguez', firstName: 'Elena', lastName: 'Rodriguez', company: 'FinTech Solutions', title: 'VP Product', location: 'Miami, FL', industry: 'FinTech', email: 'elena@fintech.com' },
    { id: 's3', name: 'Robert Chang', firstName: 'Robert', lastName: 'Chang', company: 'HealthPulse', title: 'Founder', location: 'New York, NY', industry: 'HealthTech', email: 'robert@healthpulse.com' },
    { id: 's4', name: 'Lila Vance', firstName: 'Lila', lastName: 'Vance', company: 'GreenEnergy', title: 'Head of Marketing', location: 'Austin, TX', industry: 'Renewables', email: 'lila@greenenergy.io' },
]

export function LeadsSearch() {
    const { user } = useAuthStore()
    const [searching, setSearching] = useState(false)
    const [results, setResults] = useState<typeof mockSearchResults>([])
    const [savedIds, setSavedIds] = useState<string[]>([])
    const [savingId, setSavingId] = useState<string | null>(null)

    const handleSearch = () => {
        setSearching(true)
        setTimeout(() => {
            setResults(mockSearchResults)
            setSearching(false)
        }, 1200)
    }

    const handleAddLead = async (lead: typeof mockSearchResults[0]) => {
        if (!user) return

        try {
            setSavingId(lead.id)
            const { error } = await supabase.from('leads').insert({
                user_id: user.id,
                first_name: lead.firstName,
                last_name: lead.lastName,
                email: lead.email,
                company: lead.company,
                title: lead.title,
                location: lead.location,
                source: 'search'
            })

            if (error) throw error
            setSavedIds(prev => [...prev, lead.id])
        } catch (error) {
            console.error('Error saving lead:', error)
        } finally {
            setSavingId(null)
        }
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-sky-600 to-sky-400 rounded-3xl p-8 text-white shadow-lg shadow-sky-500/20">
                <div className="max-w-3xl">
                    <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                        Find your next customer <Sparkles className="animate-pulse" />
                    </h1>
                    <p className="text-sky-50 opacity-90 mb-8">
                        Search millions of verified B2B leads across industries. Our AI helps you find the perfect match.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input
                            placeholder="Industry (e.g. SaaS)"
                            icon={<Briefcase size={16} />}
                            className="bg-white/10 text-white placeholder:text-sky-100 border-white/20 focus:bg-white/20"
                        />
                        <Input
                            placeholder="Location"
                            icon={<MapPin size={16} />}
                            className="bg-white/10 text-white placeholder:text-sky-100 border-white/20 focus:bg-white/20"
                        />
                        <Button
                            onClick={handleSearch}
                            loading={searching}
                            className="bg-white text-sky-600 hover:bg-sky-50"
                            icon={<Search size={18} />}
                        >
                            Search Leads
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-[280px_1fr] gap-6">
                {/* Advanced Filters Sidebar */}
                <aside className="bg-white rounded-2xl border border-slate-100 p-6 h-fit space-y-6">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        <Filter size={16} /> Advanced Filters
                    </h3>

                    <div className="space-y-4">
                        <Select label="Company Size" options={[
                            { value: '1-10', label: '1-10' },
                            { value: '11-50', label: '11-50' },
                            { value: '51-200', label: '51-200' },
                            { value: '201+', label: '201+' },
                        ]} />
                        <Input label="Job Title" placeholder="CEO, Founder..." />
                        <Select label="Revenue Range" options={[
                            { value: '0-1', label: '$0 - $1M' },
                            { value: '1-10', label: '$1M - $10M' },
                            { value: '10+', label: '$10M+' },
                        ]} />
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-400 mb-4 flex items-center gap-2">
                            <ShieldCheck size={12} className="text-emerald-500" />
                            Verified Leads Only
                        </p>
                        <Button variant="outline" className="w-full">Clear All</Button>
                    </div>
                </aside>

                {/* Results Area */}
                <div className="space-y-4">
                    {results.length > 0 ? (
                        <>
                            <div className="flex items-center justify-between px-2">
                                <p className="text-sm text-slate-500 font-medium">{results.length} companies matched your search</p>
                                <Button variant="ghost" size="sm" className="text-sky-600">Save Search</Button>
                            </div>
                            {results.map((item) => (
                                <div key={item.id} className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition-shadow group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-sky-50 group-hover:text-sky-500 transition-colors">
                                            <Zap size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{item.name}</h4>
                                            <p className="text-sm text-slate-500">{item.title} @ <span className="text-slate-900 font-medium">{item.company}</span></p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-xs text-slate-400 flex items-center gap-1"><MapPin size={10} /> {item.location}</span>
                                                <span className="text-xs text-slate-400 flex items-center gap-1"><Briefcase size={10} /> {item.industry}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        onClick={() => handleAddLead(item)}
                                        loading={savingId === item.id}
                                        disabled={savedIds.includes(item.id)}
                                        icon={savedIds.includes(item.id) ? <CheckCircle2 size={14} /> : <UserPlus size={14} />}
                                        variant={savedIds.includes(item.id) ? 'outline' : 'primary'}
                                    >
                                        {savedIds.includes(item.id) ? 'Saved' : 'Add Lead'}
                                    </Button>
                                </div>
                            ))}
                        </>
                    ) : (
                        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-20 text-center">
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-300">
                                <Search size={32} />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-1">Ready to find some leads?</h3>
                            <p className="text-sm text-slate-500">Enter your search criteria above to begin discovering prospects.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
