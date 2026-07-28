import DashboardShell from '../_components/DashboardShell'
import { createClient } from '@/lib/supabase/server'
import { type DbTask } from '@/app/_actions/tasks'
import LiveTaskList from './LiveTaskList'
import TaskForm from './TaskForm'

const chipStyles = [
  'border-zinc-700 text-zinc-400',
  'border-blue-800 text-blue-400 bg-blue-400/5',
  'border-yellow-800 text-yellow-400 bg-yellow-400/5',
  'border-green-800 text-green-400 bg-green-400/5',
  'border-red-800 text-red-400 bg-red-400/5',
]

export default async function TasksPage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false })

  const tasks = (data ?? []) as DbTask[]

  const chips = [
    { label: `All (${tasks.length})`,                                              style: chipStyles[0] },
    { label: `In Progress (${tasks.filter((t) => t.status === 'in_progress').length})`, style: chipStyles[1] },
    { label: `Pending (${tasks.filter((t) => t.status === 'pending').length})`,        style: chipStyles[2] },
    { label: `Completed (${tasks.filter((t) => t.status === 'completed').length})`,    style: chipStyles[3] },
    { label: `Failed (${tasks.filter((t) => t.status === 'failed').length})`,          style: chipStyles[4] },
  ]

  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Tasks</h1>
        <span className="text-xs text-zinc-500 font-mono">{tasks.length} total</span>
      </header>

      {error && (
        <div className="bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
          <p className="text-xs text-red-400">Could not load tasks — {error.message}</p>
        </div>
      )}

      <TaskForm />

      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip.label}
            className={`text-xs px-3 py-1.5 rounded-full border ${chip.style}`}
          >
            {chip.label}
          </span>
        ))}
      </div>

      <LiveTaskList tasks={tasks} />
    </DashboardShell>
  )
}
