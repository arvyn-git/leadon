import { useState } from 'react'
import { CheckCircle2, Send, ShieldCheck, Mail, Users, MessageSquare, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/authStore'

export function CampaignReview() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const [launching, setLaunching] = useState(false)

    const handleLaunch = async () => {
        if (!user) return

        try {
            setLaunching(true)
            // In a real app, we'd pull these from a builder store
            const campaignData = {
                user_id: user.id,
                name: "New Outreach Campaign",
                status: 'active',
                total_leads: 2450,
                leads_reached: 0,
                replies: 0,
                sequence: [
                    { step: 1, type: 'email', delay: 0, body: '...' },
                    { step: 2, type: 'email', delay: 2, body: '...' }
                ]
            }

            const { error } = await supabase.from('campaigns').insert(campaignData)

            if (error) throw error

            // Redirect to shared campaigns list
            navigate('/campaigns')
        } catch (error) {
            console.error('Error launching campaign:', error)
        } finally {
            setLaunching(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in text-slate-900">
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} />
                </div>
                <h2 className="text-3xl font-bold">Ready to go live?</h2>
                <p className="text-slate-500 mt-2">Double check your settings before launching the campaign.</p>
            </div>

            <div className="grid gap-4">
                <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                            <Users size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold">Audience</h4>
                            <p className="text-sm text-slate-500">2,450 leads matched your criteria</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                </div>

                <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <MessageSquare size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold">Sequence</h4>
                            <p className="text-sm text-slate-500">3 emails over 5 days with AI bridges</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                </div>

                <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                            <Mail size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold">Sender Account</h4>
                            <p className="text-sm text-slate-500">connected: {user?.email || 'account'}</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm">Change</Button>
                </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex gap-4">
                    <ShieldCheck className="text-sky-500 shrink-0" size={20} />
                    <div className="space-y-4">
                        <p className="text-sm text-slate-600 leading-relaxed font-medium">
                            Deliverability Audit Results:
                        </p>
                        <ul className="space-y-2">
                            <li className="text-xs text-slate-500 flex items-center gap-2">
                                <CheckCircle2 size={12} className="text-emerald-500" /> SPF/DKIM/DMARC Records verified
                            </li>
                            <li className="text-xs text-slate-500 flex items-center gap-2">
                                <CheckCircle2 size={12} className="text-emerald-500" /> Tracking domain set up
                            </li>
                            <li className="text-xs text-slate-500 flex items-center gap-2">
                                <CheckCircle2 size={12} className="text-emerald-500" /> Daily send limit within safety range
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="pt-8">
                <Button
                    size="lg"
                    className="w-full"
                    icon={launching ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                    onClick={handleLaunch}
                    loading={launching}
                >
                    Launch Campaign Now
                </Button>
                <p className="text-center text-xs text-slate-400 mt-4">
                    By launching, you agree to our Anti-Spam Policy.
                </p>
            </div>
        </div>
    )
}
