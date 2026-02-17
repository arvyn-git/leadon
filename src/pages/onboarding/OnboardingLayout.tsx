import { Outlet } from 'react-router-dom'
import { useLocation } from 'react-router-dom'

const steps = [
    { path: '/onboarding/welcome', label: 'Welcome' },
    { path: '/onboarding/niche', label: 'Industry' },
    { path: '/onboarding/value-prop', label: 'Value Prop' },
    { path: '/onboarding/sample-campaign', label: 'Ready' }
]

export function OnboardingLayout() {
    const location = useLocation()
    const currentStepIndex = steps.findIndex(s => s.path === location.pathname)

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-50 flex items-center justify-center p-6">
            <div className="w-full max-w-xl">
                {/* Progress */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-500 ${i <= currentStepIndex ? 'bg-sky-500 w-12' : 'bg-slate-200 w-8'
                                }`}
                        />
                    ))}
                </div>

                {/* Card */}
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-100 p-10 animate-scale-in">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}
