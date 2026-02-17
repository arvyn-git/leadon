import { useState } from 'react'
import { Plus, Mail, MessageSquare, Clock, Trash2, GripVertical } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function SequenceEditor() {
    const [steps] = useState([
        { id: 1, type: 'email', subject: 'Inquiry about GrowthFlow', delay: '0 days' },
        { id: 2, type: 'followup', subject: 'Re: Inquiry about GrowthFlow', delay: '2 days' }
    ])

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Sequence Editor</h2>
                    <p className="text-slate-500 text-sm">Define your automated outreach steps</p>
                </div>
                <Button variant="outline" size="sm" icon={<Plus size={14} />}>Add Step</Button>
            </div>

            <div className="space-y-4">
                {steps.map((step, index) => (
                    <div key={step.id} className="group relative flex gap-6">
                        {/* Step Connector */}
                        {index !== steps.length - 1 && (
                            <div className="absolute left-[20px] top-10 bottom-0 w-0.5 bg-slate-100" />
                        )}

                        <div className="flex-none">
                            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold relative z-10 border border-sky-100">
                                {index + 1}
                            </div>
                        </div>

                        <div className="flex-1 bg-white border border-slate-100 rounded-2xl p-6 hover:border-sky-200 transition-colors shadow-sm hover:shadow-md">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                        <GripVertical size={16} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                            {step.type === 'email' ? <Mail size={16} /> : <MessageSquare size={16} />}
                                            {step.subject}
                                        </h4>
                                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                            <Clock size={12} /> Wait {step.delay} before sending
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="sm" className="text-rose-500 hover:bg-rose-50 hover:text-rose-600">
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-sm text-slate-600 italic">
                                Hey {"{firstName}"}, I noticed your work at {"{company}"}...
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
