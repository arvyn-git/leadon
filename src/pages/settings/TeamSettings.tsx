import { UserPlus, Shield, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export function TeamSettings() {
    const team = [
        { id: 1, name: 'Julia Roberts', email: 'julia@company.com', role: 'Admin', status: 'active' },
        { id: 2, name: 'Tom Hardy', email: 'tom@company.com', role: 'Member', status: 'active' },
        { id: 3, name: 'Emma Stone', email: 'emma@company.com', role: 'Member', status: 'invited' },
    ]

    return (
        <div className="space-y-8 max-w-2xl">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-900 mb-1">Team Management</h2>
                    <p className="text-sm text-slate-500">Invite teammates to collaborate on campaigns.</p>
                </div>
                <Button size="sm" icon={<UserPlus size={14} />}>Invite Member</Button>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">User</th>
                            <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Role</th>
                            <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</th>
                            <th className="px-5 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {team.map(member => (
                            <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-xs">
                                            {member.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{member.name}</p>
                                            <p className="text-xs text-slate-400">{member.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-5 py-4">
                                    <span className="text-sm text-slate-600">{member.role}</span>
                                </td>
                                <td className="px-5 py-4">
                                    <Badge variant={member.status === 'active' ? 'default' : 'neutral'}>{member.status}</Badge>
                                </td>
                                <td className="px-5 py-4 text-right">
                                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                                        <MoreHorizontal size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 flex gap-3">
                <Shield size={18} className="text-sky-600 shrink-0" />
                <p className="text-xs text-sky-700 leading-relaxed font-medium">
                    Workspace security: Only Admins can manage billing and API keys.
                </p>
            </div>
        </div>
    )
}
