'use client'

import { useState } from 'react'
import { updateTaskStatus, deleteTask, type DbTask } from '@/app/_actions/tasks'

const statusConfig: Record<DbTask['status'], { badge: string; label: string }> = {
  in_progress: { badge: 'bg-blue-400/10 text-blue-400',     label: 'In Progress' },
  pending:     { badge: 'bg-yellow-400/10 text-yellow-400', label: 'Pending'     },
  completed:   { badge: 'bg-green-400/10 text-green-400',   label: 'Done'        },
  failed:      { badge: 'bg-red-400/10 text-red-400',       label: 'Failed'      },
}

const priorityConfig: Record<DbTask['priority'], string> = {
  high:   'text-red-400',
  medium: 'text-yellow-400',
  low:    'text-zinc-500',
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export default function LiveTaskList({ tasks }: { tasks: DbTask[] }) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())

  function toggleExpand(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
        <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-50">Tasks</h2>
          <span className="text-xs text-zinc-500">0 total</span>
        </div>
        <div className="px-4 py-12 text-center">
          <p className="text-sm text-zinc-500">No tasks yet — create your first one above.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-50">Tasks</h2>
        <span className="text-xs text-zinc-500">{tasks.length} total</span>
      </div>

      <ul className="divide-y divide-zinc-800">
        {tasks.map((task) => {
          const s = statusConfig[task.status]
          const isExpanded = expandedIds.has(task.id)
          const hasResult = task.status === 'completed' && !!task.result

          return (
            <li key={task.id} className="px-4 py-3">
              {/* Main row */}
              <div className="flex items-start gap-4">
                {/* Left column */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-100 truncate">{task.title}</p>
                  {task.description && (
                    <p className="text-xs text-zinc-400 mt-0.5 truncate">{task.description}</p>
                  )}
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {task.assigned_agent && `${task.assigned_agent} · `}
                    {formatDate(task.created_at)}
                  </p>
                  {(task.started_at || task.completed_at) && (
                    <p className="text-xs text-zinc-600 mt-0.5">
                      {task.started_at && `Started ${formatDateTime(task.started_at)}`}
                      {task.started_at && task.completed_at && ' · '}
                      {task.completed_at && `Completed ${formatDateTime(task.completed_at)}`}
                    </p>
                  )}
                  {task.status === 'failed' && task.error_message && (
                    <p className="text-xs text-red-400/70 mt-1 truncate">
                      {'⚠'} {task.error_message}
                    </p>
                  )}
                </div>

                {/* Right column */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    {task.status === 'in_progress' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                      {s.label}
                    </span>
                    <span className={`text-xs font-mono ${priorityConfig[task.priority]}`}>
                      {task.priority}
                    </span>
                    <form action={deleteTask}>
                      <input type="hidden" name="id" value={task.id} />
                      <button
                        type="submit"
                        title="Delete task"
                        className="text-zinc-600 hover:text-red-400 transition-colors text-base leading-none"
                      >
                        &times;
                      </button>
                    </form>
                  </div>

                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <select
                      key={task.status}
                      name="status"
                      defaultValue={task.status}
                      onChange={(e) => e.currentTarget.form?.requestSubmit()}
                      className="text-xs bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-600 cursor-pointer"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Done</option>
                      <option value="failed">Failed</option>
                    </select>
                  </form>

                  {hasResult && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(task.id)}
                      className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors font-mono"
                    >
                      {isExpanded ? 'Hide ↑' : 'View Result ↓'}
                    </button>
                  )}
                </div>
              </div>

              {/* Expansion panel */}
              {isExpanded && task.result && (
                <div className="mt-3 pt-3 border-t border-zinc-800 space-y-2">
                  <pre className="text-xs font-mono text-zinc-300 whitespace-pre-wrap break-words bg-zinc-800/50 rounded-md p-3 max-h-64 overflow-y-auto">
                    {task.result}
                  </pre>
                  {(task.started_at || task.completed_at) && (
                    <p className="text-xs text-zinc-600">
                      {task.started_at && `Started ${formatDateTime(task.started_at)}`}
                      {task.started_at && task.completed_at && '  ·  '}
                      {task.completed_at && `Completed ${formatDateTime(task.completed_at)}`}
                    </p>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
