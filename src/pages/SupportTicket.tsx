import { useState } from 'react'
import {
    Send, CheckCircle2, LifeBuoy,
    ArrowLeft, Upload, AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Link } from 'react-router-dom'

export function SupportTicket() {
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setSubmitted(true)
        }, 1500)
    }

    if (submitted) {
        return (
            <div className="max-w-2xl mx-auto py-20 px-6 animate-fade-in text-center">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <CheckCircle2 size={40} />
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mb-4">Ticket Received!</h1>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    We've logged your request (ID: #8842). Our support team usually responds within 2-4 hours during business days.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <Link to="/help">
                        <Button variant="outline">Back to Help Center</Button>
                    </Link>
                    <Link to="/dashboard">
                        <Button>Go to Dashboard</Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto py-12 px-6 animate-fade-in">
            <Link to="/help" className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-600 transition-colors mb-8 group">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to Help Center
            </Link>

            <div className="bg-white rounded-[32px] border border-slate-100 p-8 md:p-12 shadow-xl shadow-slate-200/50">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center">
                        <LifeBuoy size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">How can we help?</h1>
                        <p className="text-slate-500 text-sm">Tell us about the issue you're experiencing.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <Input label="Your Name" placeholder="John Doe" required />
                        <Input label="Work Email" type="email" placeholder="john@company.com" required />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Subject</label>
                        <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white">
                            <option>Technical Issue</option>
                            <option>Billing Question</option>
                            <option>Account Access</option>
                            <option>Feature Request</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 font-inter">Message</label>
                        <textarea
                            required
                            rows={5}
                            placeholder="Please provide as much detail as possible..."
                            className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none font-inter"
                        />
                    </div>

                    <div className="p-6 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50 text-center group hover:border-sky-300 transition-colors cursor-pointer">
                        <input type="file" className="hidden" id="file-upload" />
                        <label htmlFor="file-upload" className="cursor-pointer">
                            <Upload className="mx-auto text-slate-300 mb-2 group-hover:text-sky-500 transition-colors" size={24} />
                            <p className="text-sm font-medium text-slate-600">Click to upload screenshots</p>
                            <p className="text-xs text-slate-400 mt-1">PNG, JPG or PDF up to 10MB</p>
                        </label>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <AlertCircle className="text-amber-500 shrink-0" size={18} />
                        <p className="text-xs text-amber-700 leading-relaxed">
                            For critical system failures, check our <Link to="/status" className="font-bold underline">Status Page</Link> first. We might already be on it!
                        </p>
                    </div>

                    <Button
                        type="submit"
                        loading={loading}
                        className="w-full py-4 text-lg"
                        icon={<Send size={18} />}
                    >
                        Submit Ticket
                    </Button>
                </form>
            </div>
        </div>
    )
}
