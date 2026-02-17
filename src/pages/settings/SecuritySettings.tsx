import { Key, Smartphone, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function SecuritySettings() {
    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Security</h2>
                <p className="text-sm text-slate-500">Secure your account with multi-factor authentication.</p>
            </div>

            <div className="space-y-4">
                <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                            <Key size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 text-sm">Update Password</h4>
                            <p className="text-xs text-slate-500">Secure your account with a unique password.</p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                </div>

                <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Smartphone size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 text-sm">Two-Factor Authentication</h4>
                            <p className="text-xs text-slate-500">MFA is currently disabled.</p>
                        </div>
                    </div>
                    <Button variant="secondary" size="sm">Enable</Button>
                </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
                <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 space-y-4">
                    <div className="flex items-center gap-3 text-rose-700">
                        <AlertCircle size={20} />
                        <h4 className="font-bold text-sm">Danger Zone</h4>
                    </div>
                    <p className="text-xs text-rose-600">Once you delete your account, there is no going back. All your campaign data will be permanently removed.</p>
                    <Button variant="danger" size="sm">Delete Account</Button>
                </div>
            </div>
        </div>
    )
}
