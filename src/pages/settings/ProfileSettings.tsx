import { useState } from 'react'
import { User, Building2, Save, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthStore } from '@/stores/authStore'

export function ProfileSettings() {
    const { user } = useAuthStore()
    const [saved, setSaved] = useState(false)

    const handleSave = () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const displayName = user?.user_metadata?.full_name || user?.email || 'User'
    const initial = displayName[0]?.toUpperCase() || 'U'

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Account Profile</h2>
                <p className="text-sm text-slate-500">Manage your public information and avatar.</p>
            </div>

            <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-sky-500/20">
                    {initial}
                </div>
                <div>
                    <Button variant="outline" size="sm">Change Avatar</Button>
                    <p className="text-xs text-slate-400 mt-2">JPG, GIF or PNG. 1MB max.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Input label="Full Name" defaultValue={user?.user_metadata?.full_name || ''} icon={<User size={14} />} />
                <Input label="Job Title" placeholder="CEO, Marketing Manager" icon={<Building2 size={14} />} />
            </div>

            <Input label="Email Address" type="email" defaultValue={user?.email || ''} icon={<User size={14} />} disabled />
            <Input label="Company Name" defaultValue={user?.user_metadata?.company_name || ''} icon={<Building2 size={14} />} />

            <div className="pt-4">
                <Button onClick={handleSave} icon={saved ? <CheckCircle2 size={16} /> : <Save size={16} />}>
                    {saved ? 'Changes Saved' : 'Save Profile'}
                </Button>
            </div>
        </div>
    )
}
