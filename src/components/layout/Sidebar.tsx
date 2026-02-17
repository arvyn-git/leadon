import { NavLink, useLocation } from 'react-router-dom'
import { useAppStore } from '@/stores/appStore'
import {
    LayoutDashboard,
    BarChart3,
    Users,
    Megaphone,
    Inbox,
    Settings,
    ChevronLeft,
    ChevronRight,
    Zap,
} from 'lucide-react'

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/leads', label: 'Leads', icon: Users },
    { path: '/campaigns', label: 'Campaigns', icon: Megaphone },
    { path: '/inbox', label: 'Inbox', icon: Inbox },
    { path: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
    const { sidebarCollapsed, toggleSidebar } = useAppStore()
    const location = useLocation()

    return (
        <aside
            className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-100 flex flex-col z-40 transition-all duration-300 ${sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'
                }`}
        >
            {/* Logo */}
            <div className="h-16 flex items-center px-5 border-b border-slate-100">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-lg shadow-sky-500/25 shrink-0">
                        <Zap size={20} className="text-white" />
                    </div>
                    {!sidebarCollapsed && (
                        <span className="text-lg font-bold text-slate-900 whitespace-nowrap animate-fade-in">
                            Leadmaxer
                        </span>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path)
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                                ? 'bg-sky-50 text-sky-700'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                }`}
                        >
                            <item.icon
                                size={20}
                                className={`shrink-0 transition-colors ${isActive ? 'text-sky-600' : 'text-slate-400 group-hover:text-slate-600'
                                    }`}
                            />
                            {!sidebarCollapsed && (
                                <span className="whitespace-nowrap">{item.label}</span>
                            )}
                            {isActive && !sidebarCollapsed && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sky-500" />
                            )}
                        </NavLink>
                    )
                })}
            </nav>

            {/* Upgrade CTA */}
            {!sidebarCollapsed && (
                <div className="mx-3 mb-4 p-4 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 text-white animate-fade-in">
                    <p className="text-sm font-semibold mb-1">Upgrade to Pro</p>
                    <p className="text-xs text-sky-100 mb-3">Get unlimited AI credits & campaigns</p>
                    <button className="w-full py-2 bg-white text-sky-600 rounded-xl text-xs font-semibold hover:bg-sky-50 transition-colors cursor-pointer">
                        Upgrade Now
                    </button>
                </div>
            )}

            {/* Collapse Toggle */}
            <div className="p-3 border-t border-slate-100">
                <button
                    onClick={toggleSidebar}
                    className="w-full flex items-center justify-center p-2 rounded-xl text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors cursor-pointer"
                >
                    {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>
        </aside>
    )
}
