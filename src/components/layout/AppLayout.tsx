import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { useAppStore } from '@/stores/appStore'

export function AppLayout() {
    const { sidebarCollapsed } = useAppStore()

    return (
        <div className="min-h-screen bg-slate-50">
            <Sidebar />
            <div
                className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-[72px]' : 'ml-[260px]'
                    }`}
            >
                <Header />
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
