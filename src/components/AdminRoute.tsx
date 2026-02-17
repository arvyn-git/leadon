import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

const ADMIN_EMAILS = ['admin@leadmaxer.com'] // Configure admin emails here

export function AdminRoute({ children }: { children: React.ReactNode }) {
    const { user } = useAuthStore()

    if (!user || !ADMIN_EMAILS.includes(user.email || '')) {
        return <Navigate to="/dashboard" replace />
    }

    return <>{children}</>
}
