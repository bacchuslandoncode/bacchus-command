import type { Agent } from '../_data/mock'

const statusConfig: Record<
  Agent['status'],
  { dot: string; badge: string; label: string }
> = {
  running: { dot: 'bg-green-400',  badge: 'bg-green-400/10 text-green-400',   label: 'Running' },
  idle:    { dot: 'bg-zinc-500',   badge: 'bg-zinc-500/10 text-zinc-400',     label: 'Idle'    },
  error:   { dot: 'bg-red-400',    badge: 'bg-red-400/10 text-red-400',       label: 'Error'   },
  waiting: { dot: 'bg-yellow-400', badge: 'bg-yellow-400/10 text-yellow-400', label: 'Waiting' },
}

export default function AgentCard({ agent }: { agent: Agent }) {
  const s = statusConfig[agent.status]
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-zinc-50">{agent.name}</span>
        <span className={`flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${s.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      </div>

      <p className="text-sm text-zinc-400 leading-snug">{agent.task}</p>

      <div className="flex items-center justify-between text-xs text-zinc-600 font-mono">
        <span>{agent.tokensUsed.toLocaleString()} tok</span>
        <span>{agent.lastSeen}</span>
      </div>
    </div>
  )
}
