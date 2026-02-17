import { useParams, Outlet, useLocation, Link } from 'react-router-dom'
import { MessageSquare, Sparkles, Send, CheckCircle2 } from 'lucide-react'

export function CampaignBuilderLayout() {
    const { id } = useParams()
    const location = useLocation()

    const steps = [
        { id: 'sequence', label: 'Sequence Editor', icon: MessageSquare, path: `/campaigns/${id}/sequence` },
        { id: 'ai', label: 'AI Generator', icon: Sparkles, path: `/campaigns/${id}/ai` },
        { id: 'review', label: 'Review & Launch', icon: CheckCircle2, path: `/campaigns/${id}/review` }
    ]

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between bg-white border border-slate-100 rounded-2xl p-4 sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-8">
                    {steps.map((step) => {
                        const Icon = step.icon
                        const isActive = location.pathname === step.path
                        return (
                            <Link
                                key={step.id}
                                to={step.path}
                                className={`flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-sky-50 text-sky-600' : 'bg-slate-50 text-slate-400'}`}>
                                    <Icon size={16} />
                                </div>
                                {step.label}
                                {isActive && <div className="ml-2 w-1.5 h-1.5 rounded-full bg-sky-500" />}
                            </Link>
                        )
                    })}
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm">Save Draft</Button>
                    <Button size="sm" icon={<Send size={14} />}>Launch Campaign</Button>
                </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-8 min-h-[600px]">
                <Outlet />
            </div>
        </div>
    )
}

function Button({ children, variant = 'primary', size = 'default', icon, className = '', ...props }: any) {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
    const variants = {
        primary: "bg-sky-500 text-white hover:bg-sky-600 shadow-lg shadow-sky-500/25",
        secondary: "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10",
        outline: "bg-white text-slate-700 border border-slate-200 hover:border-sky-400 hover:text-sky-600",
        ghost: "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
        danger: "bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/25"
    }
    const sizes = {
        sm: "px-4 py-2 text-xs gap-1.5",
        default: "px-6 py-3 text-sm gap-2",
        lg: "px-8 py-4 text-base gap-2.5"
    }

    return (
        <button
            className={`${baseStyles} ${variants[variant as keyof typeof variants]} ${sizes[size as keyof typeof sizes]} ${className}`}
            {...props}
        >
            {icon && icon}
            {children}
        </button>
    )
}
