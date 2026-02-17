import { useState } from 'react'
import { Sparkles, Wand2, RefreshCcw, Target, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function AiMessageGenerator() {
    const [generating, setGenerating] = useState(false)

    const handleGenerate = () => {
        setGenerating(true)
        setTimeout(() => setGenerating(false), 2000)
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">AI Personalization Engine</h2>
                <p className="text-slate-500 text-sm">Our AI will personalize your outreach based on lead data.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                        <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <Target size={16} className="text-sky-500" /> Personalization Focus
                        </h4>
                        <div className="space-y-2">
                            {['Company recent news', 'LinkedIn summary', 'Job description', 'Shared connections'].map(item => (
                                <label key={item} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 cursor-pointer hover:border-sky-300 transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                                    <span className="text-sm text-slate-700">{item}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="bg-sky-50 rounded-2xl p-6 border border-sky-100 space-y-4 text-center">
                        <div className="w-12 h-12 bg-white rounded-xl mx-auto flex items-center justify-center text-sky-500 shadow-sm">
                            <Sparkles size={24} />
                        </div>
                        <h4 className="font-bold text-sky-900">Let the AI do the heavy lifting</h4>
                        <p className="text-sm text-sky-700 opacity-80">
                            Our LLM will analyze each leads LinkedIn profile and company website to craft the perfect bridge.
                        </p>
                        <Button
                            className="w-full bg-sky-600"
                            loading={generating}
                            onClick={handleGenerate}
                            icon={<Wand2 size={16} />}
                        >
                            Generate Personalized Bridges
                        </Button>
                    </div>
                </div>

                <div className="bg-white border-2 border-slate-50 rounded-2xl p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-4">
                        <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Preview Engine</span>
                        <Button variant="ghost" size="sm" icon={<RefreshCcw size={12} />}>New Variant</Button>
                    </div>

                    {generating ? (
                        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
                            <div className="w-10 h-10 rounded-full border-4 border-slate-100 border-t-sky-500 animate-spin" />
                            <p className="text-sm text-slate-500 font-medium animate-pulse">Analyzing prospect data...</p>
                        </div>
                    ) : (
                        <div className="flex-1 space-y-6">
                            <div className="space-y-4 animate-fade-in text-sm text-slate-600 leading-relaxed">
                                <p><span className="font-bold text-slate-900">Subject:</span> Quick question about [Company]</p>
                                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800">
                                    <MessageCircle size={14} className="mb-2" />
                                    "I saw that you recently launched your new API integration with Stripe — really impressive how you simplified that workflow."
                                </div>
                                <p>I was curious how [Name] is currently handling lead verification for your sales team...</p>
                            </div>

                            <div className="mt-auto pt-6 border-t border-slate-50 grid grid-cols-2 gap-3">
                                <div className="text-center">
                                    <p className="text-xl font-bold text-slate-900">89%</p>
                                    <p className="text-[10px] text-slate-400 uppercase">Personalization Score</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xl font-bold text-slate-900">4.2x</p>
                                    <p className="text-[10px] text-slate-400 uppercase">Predicted Lift</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
