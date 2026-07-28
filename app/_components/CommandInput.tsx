export default function CommandInput() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
      <label
        htmlFor="command-input"
        className="block text-xs font-medium text-zinc-400 mb-2"
      >
        What should the team handle?
      </label>
      <div className="flex gap-2">
        <input
          id="command-input"
          type="text"
          placeholder="e.g. Find 50 HVAC leads in Scottsdale and draft outreach emails…"
          className="flex-1 min-w-0 bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
        />
        <button
          type="button"
          className="shrink-0 px-4 py-2 bg-zinc-50 text-zinc-900 text-sm font-medium rounded-md hover:bg-zinc-200 transition-colors"
        >
          Run Command
        </button>
      </div>
    </div>
  )
}
