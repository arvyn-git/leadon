import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Home, ArrowLeft, Search, AlertTriangle } from 'lucide-react'

export function NotFound() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            <div className="relative mb-8">
                <div className="text-[120px] font-black text-slate-100 select-none">404</div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-sky-50 rounded-3xl flex items-center justify-center text-sky-500 rotate-12 shadow-xl shadow-sky-500/10">
                        <AlertTriangle size={48} />
                    </div>
                </div>
            </div>

            <h1 className="text-3xl font-bold text-slate-900 mb-4">Lost in the sauce?</h1>
            <p className="text-slate-500 max-w-md mx-auto mb-12">
                The page you're looking for doesn't exist or has been moved to a different planet.
                Let's get you back to safety.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button
                    variant="outline"
                    icon={<ArrowLeft size={18} />}
                    onClick={() => window.history.back()}
                >
                    Go Back
                </Button>
                <Link to="/dashboard">
                    <Button icon={<Home size={18} />}>
                        Back Home
                    </Button>
                </Link>
            </div>

            <div className="mt-20 flex items-center gap-8 opacity-40">
                <div className="flex flex-col items-center gap-2">
                    <Search size={20} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Search Help</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <AlertTriangle size={20} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Report Bug</span>
                </div>
            </div>
        </div>
    )
}
