import DashboardShell from '../_components/DashboardShell'
import ActivityFeed from '../_components/ActivityFeed'
import { activities } from '../_data/mock'

const typeChips = [
  { label: 'All',     style: 'border-zinc-700 text-zinc-400'                       },
  { label: 'Success', style: 'border-green-800 text-green-400 bg-green-400/5'      },
  { label: 'Warning', style: 'border-yellow-800 text-yellow-400 bg-yellow-400/5'   },
  { label: 'Error',   style: 'border-red-800 text-red-400 bg-red-400/5'            },
  { label: 'Info',    style: 'border-zinc-700 text-zinc-400 bg-zinc-800/40'        },
]

export default function ActivityPage() {
  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Activity</h1>
        <span className="text-xs text-zinc-500 font-mono">{activities.length} events</span>
      </header>

      <div className="flex flex-wrap gap-2">
        {typeChips.map((chip) => (
          <span
            key={chip.label}
            className={`text-xs px-3 py-1.5 rounded-full border ${chip.style}`}
          >
            {chip.label}
          </span>
        ))}
      </div>

      <ActivityFeed activities={activities} />
    </DashboardShell>
  )
}
