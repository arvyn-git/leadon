import { NavLink, Outlet } from 'react-router-dom'
import {
    User, Mail, CreditCard, Bell, Users,
    Sparkles, Shield, ChevronRight
} from 'lucide-react'

const settingsStyles = "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200"

const navItems = [
    { path: '/settings/account', label: 'Account Profile', icon: User },
    { path: '/settings/email', label: 'Email Provider', icon: Mail },
    { path: '/settings/ai', label: 'AI Configuration', icon: Sparkles },
    { path: '/settings/billing', label: 'Billing & Plans', icon: CreditCard },
    { path: '/settings/notifications', label: 'Notifications', icon: Bell },
    { path: '/settings/team', label: 'Team Management', icon: Users },
    { path: '/settings/security', label: 'Security', icon: Shield },
]

export function SettingsLayout() {
    return (
        <div className="max-w-6xl mx-auto animate-fade-in space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
                <p className="text-slate-500 text-sm mt-1">Manage your professional identity and workspace preferences.</p>
            </div>

            <div className="grid md:grid-cols-[280px_1fr] gap-8">
                {/* Internal Nav */}
                <aside className="space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                ${settingsStyles}
                                ${isActive
                                    ? 'bg-sky-50 text-sky-700 shadow-sm shadow-sky-500/5'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
                            `}
                        >
                            <item.icon size={18} className="shrink-0" />
                            <span className="flex-1">{item.label}</span>
                            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </NavLink>
                    ))}
                </aside>

                {/* Content Area */}
                <div className="bg-white rounded-[32px] border border-slate-100 p-8 min-h-[500px] shadow-xl shadow-slate-200/50">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}
