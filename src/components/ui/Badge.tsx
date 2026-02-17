interface BadgeProps {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
    children: React.ReactNode
    dot?: boolean
    className?: string
}

export function Badge({ variant = 'default', children, dot = false, className = '' }: BadgeProps) {
    const variants = {
        default: 'bg-sky-50 text-sky-700 border-sky-200',
        success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        warning: 'bg-amber-50 text-amber-700 border-amber-200',
        danger: 'bg-rose-50 text-rose-700 border-rose-200',
        info: 'bg-violet-50 text-violet-700 border-violet-200',
        neutral: 'bg-slate-50 text-slate-700 border-slate-200',
    }

    const dotColors = {
        default: 'bg-sky-500',
        success: 'bg-emerald-500',
        warning: 'bg-amber-500',
        danger: 'bg-rose-500',
        info: 'bg-violet-500',
        neutral: 'bg-slate-500',
    }

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
            {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
            {children}
        </span>
    )
}
