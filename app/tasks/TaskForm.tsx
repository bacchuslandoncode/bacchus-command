'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { createTask, type TaskFormState } from '@/app/_actions/tasks'

function FormPanel({ onClose }: { onClose: () => void }) {
  const [state, action, pending] = useActionState<TaskFormState, FormData>(createTask, null)

  if (state && 'success' in state) {
    return (
      <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex items-center justify-between gap-4">
        <p className="text-sm text-green-400">Task created.</p>
        <button
          type="button"
          onClick={onClose}
          className="text-xs px-3 py-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-zinc-50 hover:border-zinc-600 transition-colors font-mono shrink-0"
        >
          Done
        </button>
      </div>
    )
  }

  return (
    <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-lg p-5">
      <h2 className="text-sm font-semibold text-zinc-50 mb-4">New Task</h2>

      <form action={action} className="space-y-3">
        <div>
          <label
            htmlFor="task-title"
            className="block text-xs font-medium text-zinc-400 mb-1.5"
          >
            Title <span className="text-red-400">*</span>
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            required
            maxLength={200}
            placeholder="What needs to get done?"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
          />
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-xs font-medium text-zinc-400 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={2}
            placeholder="Optional details…"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="task-priority"
              className="block text-xs font-medium text-zinc-400 mb-1.5"
            >
              Priority <span className="text-red-400">*</span>
            </label>
            <select
              id="task-priority"
              name="priority"
              required
              defaultValue="medium"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="task-agent"
              className="block text-xs font-medium text-zinc-400 mb-1.5"
            >
              Assigned Agent
            </label>
            <input
              id="task-agent"
              name="assigned_agent"
              type="text"
              placeholder="e.g. Lead Scout"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
            />
          </div>
        </div>

        {state && 'error' in state && (
          <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-md px-3 py-2">
            {state.error}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="text-xs px-4 py-2 bg-zinc-50 text-zinc-900 font-medium rounded-md hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pending ? 'Creating…' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function TaskForm() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="text-xs px-3 py-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-zinc-50 hover:border-zinc-600 transition-colors font-mono"
      >
        {open ? '— Cancel' : '+ New Task'}
      </button>

      {open && <FormPanel onClose={() => setOpen(false)} />}
    </div>
  )
}
