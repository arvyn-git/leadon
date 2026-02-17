import { useState } from 'react'
import { Key, Sparkles, Shield, Save, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export function AiSettings() {
    const [saved, setSaved] = useState(false)
    const handleSave = () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
                    <Sparkles size={20} className="text-sky-500" /> AI Configuration
                </h2>
                <p className="text-sm text-slate-500">Enable advanced personalization with your own API keys.</p>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-4 shadow-xl shadow-slate-900/20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                        <Shield size={20} className="text-sky-400" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Bring Your Own Key (BYOK)</h4>
                        <p className="text-xs text-slate-400">Reduce costs by using your OpenAI/Apollo credits directly.</p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <Input label="OpenAI API Key" type="password" placeholder="sk-..." icon={<Key size={14} />} />
                <Input label="Apollo.io API Key" type="password" placeholder="Your API key" icon={<Key size={14} />} />
                <Input label="Claude (Anthropic) Key" type="password" placeholder="sk-ant-..." icon={<Key size={14} />} />
            </div>

            <div className="pt-4">
                <Button onClick={handleSave} icon={saved ? <CheckCircle2 size={16} /> : <Save size={16} />}>
                    {saved ? 'Settings Saved' : 'Update AI Config'}
                </Button>
            </div>
        </div>
    )
}
