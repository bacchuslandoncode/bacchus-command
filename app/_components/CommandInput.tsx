'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { runCommand, type CommandState } from '@/app/_actions/commands'

function CommandPanel({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState<CommandState, FormData>(runCommand, null)

  if (state && 'success' in state) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex-1 min-w-0 bg-green-400/10 border border-green-400/20 rounded-md px-3 py-2 text-sm text-green-400 truncate">
          ✓ Task created: {state.title}
        </div>
        <button
          type="button"
          onClick={onReset}
          className="shrink-0 px-4 py-2 bg-zinc-50 text-zinc-900 text-sm font-medium rounded-md hover:bg-zinc-200 transition-colors"
        >
          New Command
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <form action={action} className="flex gap-2">
        <input
          id="command-input"
          name="command"
          type="text"
          required
          placeholder="e.g. Find 50 HVAC leads in Scottsdale and draft outreach emails…"
          className="flex-1 min-w-0 bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 px-4 py-2 bg-zinc-50 text-zinc-900 text-sm font-medium rounded-md hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {pending ? 'Running…' : 'Run Command'}
        </button>
      </form>

      {state && 'error' in state && (
        <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-md px-3 py-2">
          {state.error}
        </p>
      )}
    </div>
  )
}

export default function CommandInput() {
  const [panelKey, setPanelKey] = useState(0)

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
      <label
        htmlFor="command-input"
        className="block text-xs font-medium text-zinc-400 mb-2"
      >
        What should the team handle?
      </label>
      <CommandPanel key={panelKey} onReset={() => setPanelKey((k) => k + 1)} />
    </div>
  )
}
