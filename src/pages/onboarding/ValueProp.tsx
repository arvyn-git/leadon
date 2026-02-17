import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ArrowRight, ArrowLeft } from 'lucide-react'

export function ValueProp() {
    const navigate = useNavigate()
    const [valueProp, setValueProp] = useState({
        whoHelp: '',
        problem: '',
        result: '',
    })

    return (
        <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Your value proposition</h2>
            <p className="text-slate-500 mb-6">We'll use this to generate personalized emails.</p>
            <div className="space-y-4 mb-8">
                <Input
                    label="Who do you help?"
                    placeholder="e.g., SaaS companies with 10-50 employees"
                    value={valueProp.whoHelp}
                    onChange={(e) => setValueProp({ ...valueProp, whoHelp: e.target.value })}
                />
                <Input
                    label="What problem do you solve?"
                    placeholder="e.g., They struggle with inconsistent lead generation"
                    value={valueProp.problem}
                    onChange={(e) => setValueProp({ ...valueProp, problem: e.target.value })}
                />
                <Input
                    label="What result do you deliver?"
                    placeholder="e.g., We help them book 5+ qualified meetings per week"
                    value={valueProp.result}
                    onChange={(e) => setValueProp({ ...valueProp, result: e.target.value })}
                />
            </div>
            <div className="flex gap-3">
                <Button variant="ghost" onClick={() => navigate('/onboarding/niche')} icon={<ArrowLeft size={16} />}>
                    Back
                </Button>
                <Button className="flex-1" onClick={() => navigate('/onboarding/sample-campaign')} icon={<ArrowRight size={16} />}>
                    Continue
                </Button>
            </div>
        </div>
    )
}
