import type { Task } from '../_data/mock'

const statusConfig: Record<Task['status'], { badge: string; label: string }> = {
  in_progress: { badge: 'bg-blue-400/10 text-blue-400',     label: 'In Progress' },
  pending:     { badge: 'bg-yellow-400/10 text-yellow-400', label: 'Pending'     },
  completed:   { badge: 'bg-green-400/10 text-green-400',   label: 'Done'        },
  failed:      { badge: 'bg-red-400/10 text-red-400',       label: 'Failed'      },
}

const priorityConfig: Record<Task['priority'], string> = {
  high:   'text-red-400',
  medium: 'text-yellow-400',
  low:    'text-zinc-500',
}

export default function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-50">Tasks</h2>
        <span className="text-xs text-zinc-500">{tasks.length} total</span>
      </div>

      <ul className="divide-y divide-zinc-800">
        {tasks.map((task) => {
          const s = statusConfig[task.status]
          return (
            <li key={task.id} className="px-4 py-3 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-zinc-100 truncate">{task.title}</p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {task.agent} · {task.created}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                  {s.label}
                </span>
                <span className={`text-xs font-mono ${priorityConfig[task.priority]}`}>
                  {task.priority}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
