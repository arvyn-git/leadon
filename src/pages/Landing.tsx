import { Link } from 'react-router-dom'
import {
    Zap, ArrowRight, Mail, BarChart3, Sparkles,
    Target, CheckCircle2, Star, Shield, Clock, TrendingUp
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

const features = [
    {
        icon: Target,
        title: 'Smart Lead Discovery',
        description: 'Find your ideal prospects with AI-powered filters. Access millions of verified B2B contacts instantly.',
    },
    {
        icon: Sparkles,
        title: 'AI Personalization',
        description: 'Generate hyper-personalized cold emails in seconds. Our AI analyzes each prospect for maximum relevance.',
    },
    {
        icon: Mail,
        title: 'Multi-Channel Outreach',
        description: 'Automated email sequences with smart follow-ups. Send at the perfect time for each timezone.',
    },
    {
        icon: BarChart3,
        title: 'Real-Time Analytics',
        description: 'Track opens, replies, and meetings booked. Optimize campaigns with actionable insights.',
    },
    {
        icon: Shield,
        title: 'Deliverability First',
        description: 'Built-in warmup, bounce detection, and rate limiting. Your sender reputation stays pristine.',
    },
    {
        icon: Clock,
        title: '15-Minute Setup',
        description: 'Go from signup to first campaign in under 15 minutes. No complex configuration needed.',
    },
]

const plans = [
    {
        name: 'Starter',
        price: 49,
        leads: '500',
        aiCredits: '100',
        campaigns: '3',
        popular: false,
    },
    {
        name: 'Pro',
        price: 99,
        leads: '2,000',
        aiCredits: '500',
        campaigns: '10',
        popular: true,
    },
    {
        name: 'Agency',
        price: 249,
        leads: '10,000',
        aiCredits: 'Unlimited',
        campaigns: 'Unlimited',
        popular: false,
    },
]

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'Founder, GrowthFlow Agency',
        text: 'Leadmaxer helped us book 3x more meetings in just 2 weeks. The AI personalization is incredible.',
        rating: 5,
    },
    {
        name: 'Marcus Johnson',
        role: 'Freelance Consultant',
        text: 'I went from zero to 12 meetings/week. The onboarding was so simple — I launched my first campaign in 10 minutes.',
        rating: 5,
    },
    {
        name: 'Priya Patel',
        role: 'CEO, DigitalEdge',
        text: 'The best cold outreach tool we\'ve used. Smart sequences and beautiful analytics. Game changer for our agency.',
        rating: 5,
    },
]

export function Landing() {
    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-lg shadow-sky-500/25">
                            <Zap size={20} className="text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">Leadmaxer</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm text-slate-600 hover:text-sky-600 transition-colors">Features</a>
                        <a href="#pricing" className="text-sm text-slate-600 hover:text-sky-600 transition-colors">Pricing</a>
                        <a href="#testimonials" className="text-sm text-slate-600 hover:text-sky-600 transition-colors">Testimonials</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/login">
                            <Button variant="ghost" size="sm">Log In</Button>
                        </Link>
                        <Link to="/signup">
                            <Button size="sm" icon={<ArrowRight size={16} />}>Start Free Trial</Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute top-20 left-1/4 w-72 h-72 bg-sky-200 rounded-full blur-[128px] opacity-40 animate-float" />
                <div className="absolute top-40 right-1/4 w-96 h-96 bg-sky-100 rounded-full blur-[128px] opacity-30" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-sky-50 to-transparent rounded-full blur-[80px] opacity-50" />

                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-sm font-medium mb-8 animate-fade-in">
                            <Sparkles size={14} />
                            AI-Powered Lead Generation
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6 animate-slide-up">
                            Book More Meetings.
                            <br />
                            <span className="bg-gradient-to-r from-sky-500 to-sky-600 bg-clip-text text-transparent">
                                Automatically.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
                            Discover leads, craft personalized emails with AI, and launch
                            automated outreach campaigns — all in under 15 minutes.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Link to="/signup">
                            <Button size="lg" icon={<ArrowRight size={18} />}>
                                Start Free 7-Day Trial
                            </Button>
                        </Link>
                        <Button variant="outline" size="lg">
                            Watch Demo
                        </Button>
                    </div>

                    <div className="flex items-center justify-center gap-6 mt-10 text-sm text-slate-400 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                        <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> No credit card required</span>
                        <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> 7-day free trial</span>
                        <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Cancel anytime</span>
                    </div>
                </div>

                {/* Dashboard Preview */}
                <div className="max-w-7xl mx-auto px-6 mt-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl p-2 shadow-2xl shadow-slate-900/20">
                        <div className="bg-slate-800 rounded-xl p-1">
                            <div className="flex gap-1.5 px-3 py-2">
                                <div className="w-3 h-3 rounded-full bg-rose-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                            </div>
                            <div className="bg-slate-50 rounded-lg p-6">
                                <div className="grid grid-cols-4 gap-4 mb-6">
                                    {[
                                        { label: 'Emails Sent', value: '2,847', color: 'sky' },
                                        { label: 'Open Rate', value: '47.2%', color: 'emerald' },
                                        { label: 'Reply Rate', value: '12.8%', color: 'amber' },
                                        { label: 'Meetings', value: '34', color: 'violet' },
                                    ].map((m) => (
                                        <div key={m.label} className="bg-white rounded-xl p-4 border border-slate-100">
                                            <p className="text-xs text-slate-400 mb-1">{m.label}</p>
                                            <p className="text-2xl font-bold text-slate-900">{m.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white rounded-xl p-4 border border-slate-100 h-40 flex items-end gap-2">
                                        {[40, 65, 50, 80, 70, 90, 85].map((h, i) => (
                                            <div key={i} className="flex-1 bg-gradient-to-t from-sky-500 to-sky-400 rounded-t-md" style={{ height: `${h}%` }} />
                                        ))}
                                    </div>
                                    <div className="bg-white rounded-xl p-4 border border-slate-100 h-40 flex items-center justify-center">
                                        <div className="relative w-28 h-28">
                                            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                                                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="75, 100" strokeLinecap="round" />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="text-lg font-bold text-slate-900">75%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Everything you need to
                            <span className="text-sky-500"> book more meetings</span>
                        </h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                            From lead discovery to meeting booking — Leadmaxer handles the entire outreach pipeline.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center mb-4 group-hover:bg-sky-100 group-hover:scale-110 transition-all duration-300">
                                    <feature.icon size={24} className="text-sky-600" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-6 bg-gradient-to-br from-sky-500 to-sky-600">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                    {[
                        { value: '10K+', label: 'Active Users' },
                        { value: '2.5M', label: 'Emails Sent' },
                        { value: '47%', label: 'Avg Open Rate' },
                        { value: '85K+', label: 'Meetings Booked' },
                    ].map((stat) => (
                        <div key={stat.label}>
                            <p className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</p>
                            <p className="text-sky-100 text-sm">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-24 px-6">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Loved by <span className="text-sky-500">thousands</span> of users
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t) => (
                            <div key={t.name} className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all duration-300">
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: t.rating }).map((_, i) => (
                                        <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                                    ))}
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white text-sm font-bold">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                                        <p className="text-xs text-slate-400">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="py-24 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Simple, transparent pricing
                        </h2>
                        <p className="text-lg text-slate-500">Start free. Upgrade when you're ready.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-300 ${plan.popular
                                    ? 'border-sky-500 shadow-xl shadow-sky-500/10 scale-105'
                                    : 'border-slate-100 hover:border-sky-200'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-sky-500 text-white text-xs font-semibold rounded-full">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-6">
                                    <span className="text-4xl font-extrabold text-slate-900">${plan.price}</span>
                                    <span className="text-slate-400 text-sm">/month</span>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-center gap-2 text-sm text-slate-600">
                                        <CheckCircle2 size={16} className="text-sky-500 shrink-0" />
                                        {plan.leads} leads/month
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-slate-600">
                                        <CheckCircle2 size={16} className="text-sky-500 shrink-0" />
                                        {plan.aiCredits} AI credits
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-slate-600">
                                        <CheckCircle2 size={16} className="text-sky-500 shrink-0" />
                                        {plan.campaigns} campaigns
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-slate-600">
                                        <CheckCircle2 size={16} className="text-sky-500 shrink-0" />
                                        Email sequences
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-slate-600">
                                        <CheckCircle2 size={16} className="text-sky-500 shrink-0" />
                                        Analytics dashboard
                                    </li>
                                </ul>
                                <Link to="/signup">
                                    <Button
                                        variant={plan.popular ? 'primary' : 'outline'}
                                        className="w-full"
                                    >
                                        {plan.popular ? 'Start Free Trial' : 'Get Started'}
                                    </Button>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-3xl p-12 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
                            <div className="relative">
                                <TrendingUp size={40} className="mx-auto mb-6 text-sky-200" />
                                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                    Ready to supercharge your outreach?
                                </h2>
                                <p className="text-sky-100 text-lg mb-8 max-w-xl mx-auto">
                                    Join thousands of businesses booking more meetings with AI-powered lead generation.
                                </p>
                                <Link to="/signup">
                                    <Button
                                        size="lg"
                                        className="bg-white !text-sky-600 hover:bg-sky-50 shadow-lg shadow-sky-800/20"
                                    >
                                        Start Free Trial →
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12 px-6">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
                                    <Zap size={16} className="text-white" />
                                </div>
                                <span className="text-lg font-bold text-white">Leadmaxer</span>
                            </div>
                            <p className="text-sm leading-relaxed">
                                AI-powered lead generation and outreach for small businesses and agencies.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-3 text-sm">Product</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#features" className="hover:text-sky-400 transition-colors">Features</a></li>
                                <li><Link to="/pricing" className="hover:text-sky-400 transition-colors">Pricing</Link></li>
                                <li><a href="#" className="hover:text-sky-400 transition-colors">Integrations</a></li>
                                <li><a href="#" className="hover:text-sky-400 transition-colors">API</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-3 text-sm">Company</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-sky-400 transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-sky-400 transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-sky-400 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-sky-400 transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-3 text-sm">Legal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/privacy-policy" className="hover:text-sky-400 transition-colors">Privacy Policy</Link></li>
                                <li><Link to="/terms-of-service" className="hover:text-sky-400 transition-colors">Terms of Service</Link></li>
                                <li><Link to="/cookie-policy" className="hover:text-sky-400 transition-colors">Cookie Policy</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-800 pt-6 text-center text-sm">
                        <p>&copy; 2026 Leadmaxer. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
