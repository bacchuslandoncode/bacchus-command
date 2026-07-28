const stats = [
  { label: 'Active Agents',          value: '3',     sub: '1 idle'          },
  { label: 'Tasks Completed Today',  value: '2',     sub: 'of 6 total'      },
  { label: 'Approvals Waiting',      value: '4',     sub: 'requires action' },
  { label: 'Est. API Cost Today',    value: '$2.14', sub: 'across 4 agents' },
]

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <p className="text-xs text-zinc-500">{stat.label}</p>
          <p className="text-2xl font-semibold text-zinc-50 mt-1 tabular-nums">{stat.value}</p>
          <p className="text-xs text-zinc-600 mt-0.5">{stat.sub}</p>
        </div>
      ))}
    </div>
  )
}
