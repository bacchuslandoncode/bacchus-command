import DashboardShell from '../_components/DashboardShell'
import AgentCard from '../_components/AgentCard'
import { agents } from '../_data/mock'
import type { Agent } from '../_data/mock'

const statusConfig: Record<Agent['status'], { badge: string; label: string }> = {
  running: { badge: 'bg-green-400/10 text-green-400',   label: 'Running' },
  idle:    { badge: 'bg-zinc-500/10 text-zinc-400',     label: 'Idle'    },
  error:   { badge: 'bg-red-400/10 text-red-400',       label: 'Error'   },
  waiting: { badge: 'bg-yellow-400/10 text-yellow-400', label: 'Waiting' },
}

export default function AgentsPage() {
  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Agents</h1>
        <span className="text-xs text-zinc-500 font-mono">{agents.length} registered</span>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-800">
          <h2 className="text-sm font-semibold text-zinc-50">Agent Details</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Current Task
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Tokens Used
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Last Seen
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {agents.map((agent) => {
                const s = statusConfig[agent.status]
                return (
                  <tr key={agent.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="px-4 py-3 font-medium text-zinc-100 whitespace-nowrap">
                      {agent.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                        {s.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-400 max-w-xs truncate">
                      {agent.task}
                    </td>
                    <td className="px-4 py-3 text-right text-zinc-400 font-mono text-xs whitespace-nowrap">
                      {agent.tokensUsed.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-zinc-500 font-mono text-xs whitespace-nowrap">
                      {agent.lastSeen}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  )
}
