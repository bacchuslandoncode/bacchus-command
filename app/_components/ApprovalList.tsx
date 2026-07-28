import type { Approval } from '../_data/mock'

const typeConfig: Record<Approval['type'], { badge: string; label: string }> = {
  file_write: { badge: 'bg-blue-400/10 text-blue-400',     label: 'File Write' },
  api_call:   { badge: 'bg-purple-400/10 text-purple-400', label: 'API Call'   },
  deploy:     { badge: 'bg-yellow-400/10 text-yellow-400', label: 'Deploy'     },
  delete:     { badge: 'bg-red-400/10 text-red-400',       label: 'Delete'     },
}

export default function ApprovalList({ approvals }: { approvals: Approval[] }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-50">Approvals</h2>
        <span className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded-full font-medium">
          {approvals.length} pending
        </span>
      </div>

      <ul className="divide-y divide-zinc-800">
        {approvals.map((approval) => {
          const t = typeConfig[approval.type]
          return (
            <li key={approval.id} className="px-4 py-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm text-zinc-100">{approval.title}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {approval.agent} · {approval.requestedAt}
                  </p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${t.badge}`}>
                  {t.label}
                </span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">{approval.description}</p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled
                  title="Connect an API to enable actions"
                  className="text-xs px-3 py-1.5 rounded bg-green-500/10 text-green-400 font-medium opacity-50 cursor-not-allowed"
                >
                  Approve
                </button>
                <button
                  type="button"
                  disabled
                  title="Connect an API to enable actions"
                  className="text-xs px-3 py-1.5 rounded bg-red-500/10 text-red-400 font-medium opacity-50 cursor-not-allowed"
                >
                  Reject
                </button>
                <span className="text-xs text-zinc-700">mock</span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
