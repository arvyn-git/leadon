import { NavLink, Outlet } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    Megaphone,
    ShieldCheck,
    Activity,
    ChevronRight,
    Settings
} from 'lucide-react'

const adminNavStyles = "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200"

const adminNavItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { path: '/admin/users', label: 'User Management', icon: Users },
    { path: '/admin/campaigns', label: 'Campaign Monitoring', icon: Megaphone },
    { path: '/admin/system', label: 'System Health', icon: Activity },
    { path: '/admin/settings', label: 'Global Settings', icon: Settings },
]

export function AdminLayout() {
    return (
        <div className="max-w-7xl mx-auto animate-fade-in space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        Admin Command Center <ShieldCheck className="text-sky-500" />
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Global platform oversight, management, and telemetry.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-[280px_1fr] gap-8">
                {/* Admin Nav */}
                <aside className="space-y-1">
                    {adminNavItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.exact}
                            className={({ isActive }) => `
                                ${adminNavStyles}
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
                <div className="min-h-[600px]">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}
