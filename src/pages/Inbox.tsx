import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
    Search, Calendar, Send,
    Clock, Star, Loader2, Sparkles as SparklesIcon
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/authStore'
import type { Message } from '@/types/database'

const sentimentConfig: Record<string, { variant: 'success' | 'warning' | 'danger' | 'neutral'; label: string }> = {
    interested: { variant: 'success', label: '🟢 Interested' },
    neutral: { variant: 'warning', label: '🟡 Neutral' },
    not_interested: { variant: 'danger', label: '🔴 Not Interested' },
    ooo: { variant: 'neutral', label: '⏸️ OOO' },
}

export function Inbox() {
    const { user } = useAuthStore()
    const [messages, setMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
    const [replyText, setReplyText] = useState('')
    const [sending, setSending] = useState(false)

    useEffect(() => {
        if (!user) return
        fetchMessages()

        // Real-time subscription
        const channel = supabase
            .channel('realtime_messages')
            .on('postgres_changes', {
                event: 'INSERT',
                schema: 'public',
                table: 'messages',
                filter: `user_id=eq.${user.id}`
            }, (payload) => {
                setMessages(prev => [payload.new as Message, ...prev])
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [user])

    const fetchMessages = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('messages')
                .select('*, leads(first_name, last_name, company, email)')
                .order('created_at', { ascending: false })

            if (error) throw error
            setMessages(data || [])
            if (data?.length > 0 && !selectedLeadId) {
                setSelectedLeadId(data[0].lead_id)
            }
        } catch (error) {
            console.error('Error fetching messages:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSendMessage = async () => {
        if (!user || !selectedLeadId || !replyText.trim()) return

        try {
            setSending(true)
            const newMessage = {
                user_id: user.id,
                lead_id: selectedLeadId,
                direction: 'outbound',
                body: replyText,
                sentiment: 'neutral',
                read: true
            }

            const { error } = await supabase.from('messages').insert(newMessage)
            if (error) throw error

            setReplyText('')
        } catch (error) {
            console.error('Error sending message:', error)
        } finally {
            setSending(false)
        }
    }

    // Grouping logic for the sidebar
    const conversations = messages.reduce((acc: any[], msg: any) => {
        const existing = acc.find(c => c.lead_id === msg.lead_id)
        if (existing) {
            existing.messages.push(msg)
            if (new Date(msg.created_at) > new Date(existing.last_at)) {
                existing.last_message = msg.body
                existing.last_at = msg.created_at
                existing.unread = !msg.read && msg.direction === 'inbound'
            }
        } else {
            acc.push({
                lead_id: msg.lead_id,
                lead: msg.leads,
                last_message: msg.body,
                last_at: msg.created_at,
                unread: !msg.read && msg.direction === 'inbound',
                sentiment: msg.sentiment,
                messages: [msg]
            })
        }
        return acc
    }, []).sort((a, b) => new Date(b.last_at).getTime() - new Date(a.last_at).getTime())

    const selectedConv = conversations.find(c => c.lead_id === selectedLeadId)

    return (
        <div className="animate-fade-in text-slate-900">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Inbox</h1>
                    <p className="text-slate-500 text-sm mt-1">
                        {conversations.filter(c => c.unread).length} unread conversations
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden flex shadow-xl shadow-slate-200/50" style={{ height: 'calc(100vh - 180px)' }}>
                {/* Conversation List */}
                <div className="w-[380px] border-r border-slate-100 flex flex-col shrink-0">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20 gap-3">
                                <Loader2 className="animate-spin text-sky-500" size={24} />
                                <p className="text-xs text-slate-400">Loading inbox...</p>
                            </div>
                        ) : conversations.length === 0 ? (
                            <div className="p-10 text-center">
                                <p className="text-sm text-slate-400">No conversations yet.</p>
                            </div>
                        ) : conversations.map((conv) => (
                            <button
                                key={conv.lead_id}
                                onClick={() => setSelectedLeadId(conv.lead_id)}
                                className={`w-full text-left p-4 border-b border-slate-50 transition-colors cursor-pointer ${selectedLeadId === conv.lead_id ? 'bg-sky-50' : 'hover:bg-slate-50'
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                                        {conv.lead?.first_name?.[0]}{conv.lead?.last_name?.[0]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className={`text-sm ${conv.unread ? 'font-bold text-slate-900' : 'font-semibold text-slate-700'}`}>
                                                {conv.lead?.first_name} {conv.lead?.last_name}
                                            </p>
                                            <span className="text-[10px] text-slate-400">{new Date(conv.last_at).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-xs text-slate-400 truncate">{conv.lead?.company}</p>
                                        <p className={`text-xs mt-1 truncate ${conv.unread ? 'text-slate-800 font-medium' : 'text-slate-500'}`}>
                                            {conv.last_message}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <Badge variant={sentimentConfig[conv.sentiment]?.variant || 'neutral'}>
                                                {sentimentConfig[conv.sentiment]?.label || 'Neutral'}
                                            </Badge>
                                            {conv.unread && <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Thread View */}
                <div className="flex-1 flex flex-col bg-slate-50/30">
                    {selectedConv ? (
                        <>
                            <div className="p-4 border-b border-slate-100 bg-white flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 text-sm font-bold">
                                        {selectedConv.lead?.first_name?.[0]}{selectedConv.lead?.last_name?.[0]}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{selectedConv.lead?.first_name} {selectedConv.lead?.last_name}</p>
                                        <p className="text-xs text-slate-400">{selectedConv.lead?.email} · {selectedConv.lead?.company}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button size="sm" variant="outline" icon={<Calendar size={14} />}>Schedule</Button>
                                    <Button size="sm" variant="outline" icon={<Star size={14} />}>Mark Won</Button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {selectedConv.messages.sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()).map((msg: any) => (
                                    <div key={msg.id} className={`flex ${msg.direction === 'outbound' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${msg.direction === 'outbound'
                                            ? 'bg-sky-500 text-white rounded-tr-none'
                                            : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                                            }`}>
                                            <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.body}</p>
                                            <p className={`text-[10px] mt-2 flex items-center gap-1 ${msg.direction === 'outbound' ? 'text-sky-100' : 'text-slate-400'}`}>
                                                <Clock size={10} /> {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 bg-white border-t border-slate-100">
                                <div className="flex gap-3">
                                    <textarea
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        placeholder="Type your reply..."
                                        rows={3}
                                        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
                                    />
                                    <div className="flex flex-col gap-2">
                                        <Button
                                            size="sm"
                                            icon={sending ? <Loader2 className="animate-spin" size={14} /> : <Send size={14} />}
                                            disabled={!replyText.trim() || sending}
                                            onClick={handleSendMessage}
                                        >
                                            Send
                                        </Button>
                                        <Button size="sm" variant="outline" icon={<SparklesIcon size={14} />}>
                                            AI
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-200 mb-4">
                                <Send size={32} />
                            </div>
                            <h3 className="font-bold text-slate-900">Select a conversation</h3>
                            <p className="text-sm text-slate-500">Pick a lead from the list to view your interaction history.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
