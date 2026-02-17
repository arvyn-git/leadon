import { Search, Book, MessageCircle, PlayCircle, ExternalLink, LifeBuoy } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

const categories = [
    { title: 'Getting Started', icon: PlayCircle, articles: 12, color: 'text-emerald-500' },
    { title: 'Campaign Setup', icon: Book, articles: 24, color: 'text-sky-500' },
    { title: 'Lead Sourcing', icon: Search, articles: 18, color: 'text-violet-500' },
    { title: 'AI Personalization', icon: MessageCircle, articles: 15, color: 'text-amber-500' },
]

export function HelpCenter() {
    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-fade-in py-8">
            <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                    <LifeBuoy size={32} />
                </div>
                <h1 className="text-4xl font-bold text-slate-900">How can we help?</h1>
                <div className="max-w-xl mx-auto relative group">
                    <Input
                        placeholder="Search for articles, guides, and more..."
                        className="h-14 pl-12 rounded-2xl shadow-xl shadow-slate-200/50 border-slate-100 group-hover:border-sky-300 transition-all font-medium"
                    />
                    <Search className="absolute left-4 top-4 text-slate-400" size={20} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {categories.map((cat) => (
                    <div key={cat.title} className="bg-white border border-slate-100 p-6 rounded-[32px] hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer group text-center space-y-3">
                        <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform ${cat.color}`}>
                            <cat.icon size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900">{cat.title}</h3>
                        <p className="text-sm text-slate-500">{cat.articles} articles</p>
                    </div>
                ))}
            </div>

            <div className="bg-slate-900 rounded-[40px] p-12 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-lg text-center md:text-left">
                        <h2 className="text-3xl font-bold mb-4">Still need assistance?</h2>
                        <p className="text-slate-400 leading-relaxed mb-8">
                            Our success team is available 24/7 to help you optimize your outreach campaigns and maximize your conversions.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                            <Button className="bg-white text-slate-900 hover:bg-slate-50">Chat with Support</Button>
                            <Button variant="outline" className="text-white border-white/20 hover:bg-white/10" icon={<ExternalLink size={14} />}>
                                Community Forum
                            </Button>
                        </div>
                    </div>
                    <div className="flex -space-x-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-16 h-16 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                                <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Support Team" className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
