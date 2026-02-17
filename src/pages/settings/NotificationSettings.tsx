

export function NotificationSettings() {
    const sections = [
        {
            title: 'Outreach Alerts',
            items: [
                { id: 'replies', label: 'New Replies', desc: 'Notify me when a lead responds to a sequence.', on: true },
                { id: 'meetings', label: 'Meetings Booked', desc: 'Alert when a meeting is detected in your inbox.', on: true },
            ]
        },
        {
            title: 'System Notifications',
            items: [
                { id: 'campaigns', label: 'Campaign Finished', desc: 'Notify when all steps in a sequence are completed.', on: true },
                { id: 'credits', label: 'Bounced Emails', desc: 'Critical alerts about high bounce rates.', on: true },
            ]
        },
        {
            title: 'Marketing & Summary',
            items: [
                { id: 'digest', label: 'Daily Digest', desc: 'A morning summary of your best performing campaigns.', on: false },
                { id: 'tips', label: 'Growth Tips', desc: 'New outreach strategies and platform updates.', on: false },
            ]
        }
    ]

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Notifications</h2>
                <p className="text-sm text-slate-500">Configure how and when you want to be notified.</p>
            </div>

            <div className="space-y-8">
                {sections.map(section => (
                    <div key={section.title} className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">{section.title}</h3>
                        <div className="space-y-1">
                            {section.items.map(item => (
                                <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">{item.label}</p>
                                        <p className="text-xs text-slate-500">{item.desc}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" defaultChecked={item.on} className="sr-only peer" />
                                        <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-sky-400 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500" />
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
