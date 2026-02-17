import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { Select } from '@/components/ui/Input'
import {
    ArrowLeft, ArrowRight, Plus, Trash2, Sparkles, CheckCircle2,
    Rocket, Mail, Users, FileText, Eye
} from 'lucide-react'

const wizardSteps = ['Basic Info', 'Select Leads', 'Email Sequence', 'Review']

export function CampaignCreate() {
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [campaign, setCampaign] = useState({
        name: '',
        timezone: 'America/New_York',
        dailyLimit: 50,
    })
    const [sequence, setSequence] = useState([
        { subject: '', body: '', delayDays: 0, aiGenerated: false },
    ])
    const [aiLoading, setAiLoading] = useState<number | null>(null)

    const addStep = () => {
        if (sequence.length < 5) {
            setSequence([...sequence, { subject: '', body: '', delayDays: 3, aiGenerated: false }])
        }
    }

    const removeStep = (index: number) => {
        setSequence(sequence.filter((_, i) => i !== index))
    }

    const updateSequence = (index: number, field: string, value: string | number) => {
        setSequence(sequence.map((s, i) => i === index ? { ...s, [field]: value } : s))
    }

    const generateWithAI = async (index: number) => {
        setAiLoading(index)
        // Simulate AI generation
        await new Promise((r) => setTimeout(r, 2000))
        updateSequence(index, 'subject', 'Quick question about {{company}}')
        updateSequence(index, 'body', `Hi {{first_name}},\n\nI noticed {{company}} is growing fast — congrats on the momentum!\n\nWe help companies like yours streamline their lead generation, and I had a quick idea that might help you book 3-5x more qualified meetings.\n\nWould you be open to a 15-minute chat this week?\n\nBest,\n{{sender_name}}`)
        updateSequence(index, 'aiGenerated', true as any)
        setAiLoading(null)
    }

    const handleLaunch = () => {
        navigate('/campaigns')
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/campaigns')} className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Create Campaign</h1>
                    <p className="text-slate-500 text-sm mt-0.5">Set up your outreach campaign in a few steps</p>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center gap-3 bg-white rounded-2xl border border-slate-100 p-4">
                {wizardSteps.map((label, i) => (
                    <div key={label} className="flex items-center gap-3 flex-1">
                        <div className={`flex items-center gap-2 ${i <= step ? 'text-sky-600' : 'text-slate-400'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${i < step ? 'bg-sky-500 text-white' :
                                    i === step ? 'bg-sky-100 text-sky-600 ring-2 ring-sky-500' :
                                        'bg-slate-100 text-slate-400'
                                }`}>
                                {i < step ? <CheckCircle2 size={16} /> : i + 1}
                            </div>
                            <span className="text-sm font-medium hidden sm:block">{label}</span>
                        </div>
                        {i < wizardSteps.length - 1 && (
                            <div className={`flex-1 h-0.5 rounded-full hidden sm:block ${i < step ? 'bg-sky-500' : 'bg-slate-200'}`} />
                        )}
                    </div>
                ))}
            </div>

            {/* Step Content */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8">
                {/* Step 0: Basic Info */}
                {step === 0 && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                                <FileText size={20} className="text-sky-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900">Campaign Details</h2>
                                <p className="text-sm text-slate-500">Set the basics for your campaign</p>
                            </div>
                        </div>
                        <Input
                            label="Campaign Name"
                            placeholder="e.g., Q1 SaaS Outreach"
                            value={campaign.name}
                            onChange={(e) => setCampaign({ ...campaign, name: e.target.value })}
                            required
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Select
                                label="Timezone"
                                value={campaign.timezone}
                                onChange={(e) => setCampaign({ ...campaign, timezone: e.target.value })}
                                options={[
                                    { value: 'America/New_York', label: 'Eastern Time (ET)' },
                                    { value: 'America/Chicago', label: 'Central Time (CT)' },
                                    { value: 'America/Denver', label: 'Mountain Time (MT)' },
                                    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
                                    { value: 'Europe/London', label: 'GMT (London)' },
                                    { value: 'Asia/Kolkata', label: 'IST (India)' },
                                ]}
                            />
                            <Input
                                label="Daily Send Limit"
                                type="number"
                                value={campaign.dailyLimit}
                                onChange={(e) => setCampaign({ ...campaign, dailyLimit: parseInt(e.target.value) || 0 })}
                                placeholder="50"
                            />
                        </div>
                    </div>
                )}

                {/* Step 1: Select Leads */}
                {step === 1 && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                                <Users size={20} className="text-sky-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900">Select Leads</h2>
                                <p className="text-sm text-slate-500">Choose how to add leads to this campaign</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { icon: Users, label: 'From Lead Database', desc: 'Select from your existing leads', count: '847 available' },
                                { icon: FileText, label: 'Upload CSV', desc: 'Import leads from a CSV file', count: 'Bulk upload' },
                                { icon: Plus, label: 'Manual Entry', desc: 'Add leads one by one', count: 'One at a time' },
                            ].map((option) => (
                                <button
                                    key={option.label}
                                    className="p-5 rounded-xl border-2 border-slate-100 hover:border-sky-300 hover:bg-sky-50 transition-all text-left cursor-pointer group"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-sky-100 flex items-center justify-center mb-3 transition-colors">
                                        <option.icon size={20} className="text-slate-500 group-hover:text-sky-600" />
                                    </div>
                                    <p className="font-medium text-slate-900 text-sm">{option.label}</p>
                                    <p className="text-xs text-slate-400 mt-1">{option.desc}</p>
                                    <p className="text-xs text-sky-600 mt-2 font-medium">{option.count}</p>
                                </button>
                            ))}
                        </div>
                        <div className="bg-sky-50 rounded-xl p-4 border border-sky-200">
                            <p className="text-sm text-sky-700 font-medium">
                                📊 Estimated campaign duration: ~{Math.ceil(150 / campaign.dailyLimit)} days for 150 leads at {campaign.dailyLimit} emails/day
                            </p>
                        </div>
                    </div>
                )}

                {/* Step 2: Email Sequence */}
                {step === 2 && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                                    <Mail size={20} className="text-sky-600" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-slate-900">Email Sequence</h2>
                                    <p className="text-sm text-slate-500">Create your outreach sequence (up to 5 steps)</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {sequence.map((emailStep, i) => (
                                <div key={i} className="border border-slate-200 rounded-xl p-5 hover:border-sky-200 transition-colors">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center text-sm font-bold">{i + 1}</span>
                                            <span className="text-sm font-medium text-slate-700">
                                                {i === 0 ? 'Initial Email' : `Follow-up ${i}`}
                                            </span>
                                            {i > 0 && (
                                                <span className="text-xs text-slate-400 ml-2">after {emailStep.delayDays} days</span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                icon={<Sparkles size={14} />}
                                                loading={aiLoading === i}
                                                onClick={() => generateWithAI(i)}
                                            >
                                                {aiLoading === i ? 'Generating...' : 'Generate with AI'}
                                            </Button>
                                            {sequence.length > 1 && (
                                                <button
                                                    onClick={() => removeStep(i)}
                                                    className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <Input
                                            label="Subject Line"
                                            placeholder="e.g., Quick question about {{company}}"
                                            value={emailStep.subject}
                                            onChange={(e) => updateSequence(i, 'subject', e.target.value)}
                                        />
                                        <Textarea
                                            label="Email Body"
                                            placeholder="Write your email content... Use {{first_name}}, {{company}}, {{title}} as variables"
                                            value={emailStep.body}
                                            onChange={(e) => updateSequence(i, 'body', e.target.value)}
                                            rows={6}
                                        />
                                        {i > 0 && (
                                            <Input
                                                label="Send after (days)"
                                                type="number"
                                                value={emailStep.delayDays}
                                                onChange={(e) => updateSequence(i, 'delayDays', parseInt(e.target.value) || 0)}
                                                className="max-w-32"
                                            />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            icon={<Plus size={16} />}
                            onClick={addStep}
                            disabled={sequence.length >= 5}
                            className="w-full"
                        >
                            Add Follow-up ({sequence.length}/5)
                        </Button>
                    </div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                                <Eye size={20} className="text-emerald-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900">Review & Launch</h2>
                                <p className="text-sm text-slate-500">Review your campaign before launching</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-slate-50 rounded-xl p-4">
                                <h4 className="text-xs font-medium text-slate-400 uppercase mb-2">Campaign</h4>
                                <p className="text-sm font-medium text-slate-900">{campaign.name || 'Untitled Campaign'}</p>
                                <p className="text-xs text-slate-500 mt-1">{campaign.dailyLimit} emails/day · {campaign.timezone}</p>
                            </div>
                            <div className="bg-slate-50 rounded-xl p-4">
                                <h4 className="text-xs font-medium text-slate-400 uppercase mb-2">Leads</h4>
                                <p className="text-sm font-medium text-slate-900">150 leads selected</p>
                                <p className="text-xs text-slate-500 mt-1">~{Math.ceil(150 / campaign.dailyLimit)} days to complete</p>
                            </div>
                            <div className="bg-slate-50 rounded-xl p-4">
                                <h4 className="text-xs font-medium text-slate-400 uppercase mb-2">Sequence</h4>
                                <p className="text-sm font-medium text-slate-900">{sequence.length} email {sequence.length === 1 ? 'step' : 'steps'}</p>
                                {sequence.map((s, i) => (
                                    <div key={i} className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                                        <span className="w-5 h-5 rounded bg-sky-100 text-sky-600 flex items-center justify-center font-bold">{i + 1}</span>
                                        {s.subject || 'No subject'}
                                        {i > 0 && <span className="text-slate-400">({s.delayDays}d delay)</span>}
                                    </div>
                                ))}
                            </div>

                            {/* Deliverability Score */}
                            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="text-sm font-medium text-emerald-700">Deliverability Score</h4>
                                        <p className="text-xs text-emerald-600 mt-0.5">Your campaign looks good to go ✨</p>
                                    </div>
                                    <div className="text-2xl font-bold text-emerald-600">92/100</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
                <Button
                    variant="ghost"
                    onClick={() => step > 0 ? setStep(step - 1) : navigate('/campaigns')}
                    icon={<ArrowLeft size={16} />}
                >
                    {step === 0 ? 'Cancel' : 'Back'}
                </Button>
                {step < 3 ? (
                    <Button
                        onClick={() => setStep(step + 1)}
                        icon={<ArrowRight size={16} />}
                    >
                        Continue
                    </Button>
                ) : (
                    <Button onClick={handleLaunch} icon={<Rocket size={16} />}>
                        Launch Campaign
                    </Button>
                )}
            </div>
        </div>
    )
}
