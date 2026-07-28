import DashboardShell from '../_components/DashboardShell'
import TaskList from '../_components/TaskList'
import { tasks } from '../_data/mock'

const statusChips = [
  { label: 'All',         style: 'border-zinc-700 text-zinc-400'                             },
  { label: 'In Progress', style: 'border-blue-800 text-blue-400 bg-blue-400/5'               },
  { label: 'Pending',     style: 'border-yellow-800 text-yellow-400 bg-yellow-400/5'         },
  { label: 'Completed',   style: 'border-green-800 text-green-400 bg-green-400/5'            },
  { label: 'Failed',      style: 'border-red-800 text-red-400 bg-red-400/5'                  },
]

export default function TasksPage() {
  const counts = {
    in_progress: tasks.filter((t) => t.status === 'in_progress').length,
    pending:     tasks.filter((t) => t.status === 'pending').length,
    completed:   tasks.filter((t) => t.status === 'completed').length,
    failed:      tasks.filter((t) => t.status === 'failed').length,
  }

  const chipsWithCounts = [
    { ...statusChips[0], label: `All (${tasks.length})`                       },
    { ...statusChips[1], label: `In Progress (${counts.in_progress})`         },
    { ...statusChips[2], label: `Pending (${counts.pending})`                 },
    { ...statusChips[3], label: `Completed (${counts.completed})`             },
    { ...statusChips[4], label: `Failed (${counts.failed})`                   },
  ]

  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Tasks</h1>
        <span className="text-xs text-zinc-500 font-mono">{tasks.length} total</span>
      </header>

      <div className="flex flex-wrap gap-2">
        {chipsWithCounts.map((chip) => (
          <span
            key={chip.label}
            className={`text-xs px-3 py-1.5 rounded-full border ${chip.style}`}
          >
            {chip.label}
          </span>
        ))}
      </div>

      <TaskList tasks={tasks} />
    </DashboardShell>
  )
}
