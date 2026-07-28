'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { createLead, type LeadFormState } from '@/app/_actions/leads'

const INPUT = 'w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500'
const TEXTAREA = `${INPUT} resize-none`

function FormPanel({ onClose }: { onClose: () => void }) {
  const [state, action, pending] = useActionState<LeadFormState, FormData>(createLead, null)

  if (state && 'success' in state) {
    return (
      <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex items-center justify-between gap-4">
        <p className="text-sm text-green-400">Lead created.</p>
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
      <h2 className="text-sm font-semibold text-zinc-50 mb-4">New Lead</h2>

      <form action={action} className="space-y-3">
        <div>
          <label htmlFor="lead-business" className="block text-xs font-medium text-zinc-400 mb-1.5">
            Business Name <span className="text-red-400">*</span>
          </label>
          <input
            id="lead-business"
            name="business_name"
            type="text"
            required
            maxLength={200}
            placeholder="e.g. Desert Air HVAC"
            className={INPUT}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="lead-category" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Category
            </label>
            <input
              id="lead-category"
              name="category"
              type="text"
              maxLength={100}
              placeholder="e.g. HVAC"
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="lead-city" className="block text-xs font-medium text-zinc-400 mb-1.5">
              City
            </label>
            <input
              id="lead-city"
              name="city"
              type="text"
              maxLength={100}
              placeholder="e.g. Phoenix"
              className={INPUT}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="lead-state" className="block text-xs font-medium text-zinc-400 mb-1.5">
              State
            </label>
            <input
              id="lead-state"
              name="state"
              type="text"
              maxLength={50}
              defaultValue="AZ"
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="lead-website" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Website
            </label>
            <input
              id="lead-website"
              name="website"
              type="text"
              maxLength={200}
              placeholder="e.g. desertair.com"
              className={INPUT}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="lead-phone" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Phone
            </label>
            <input
              id="lead-phone"
              name="phone"
              type="text"
              maxLength={50}
              placeholder="e.g. 602-555-0123"
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="lead-email" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Email
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              maxLength={200}
              placeholder="e.g. info@desertair.com"
              className={INPUT}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="lead-score" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Score (0–100)
            </label>
            <input
              id="lead-score"
              name="lead_score"
              type="number"
              min={0}
              max={100}
              placeholder="e.g. 85"
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="lead-status" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Status
            </label>
            <select
              id="lead-status"
              name="status"
              defaultValue="new"
              className={INPUT}
            >
              <option value="new">New</option>
              <option value="researching">Researching</option>
              <option value="demo_ready">Demo Ready</option>
              <option value="contacted">Contacted</option>
              <option value="replied">Replied</option>
              <option value="closed">Closed</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label htmlFor="lead-followup" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Follow-up Date
            </label>
            <input
              id="lead-followup"
              name="follow_up_date"
              type="date"
              className={`${INPUT} [color-scheme:dark]`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="lead-problems" className="block text-xs font-medium text-zinc-400 mb-1.5">
            Website Problems
          </label>
          <textarea
            id="lead-problems"
            name="website_problems"
            rows={2}
            placeholder="e.g. No mobile version, missing contact form, slow load…"
            className={TEXTAREA}
          />
        </div>

        <div>
          <label htmlFor="lead-notes" className="block text-xs font-medium text-zinc-400 mb-1.5">
            Notes
          </label>
          <textarea
            id="lead-notes"
            name="notes"
            rows={2}
            placeholder="e.g. Owner runs ads, looking to build new site…"
            className={TEXTAREA}
          />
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
            {pending ? 'Creating…' : 'Create Lead'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function LeadForm() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="text-xs px-3 py-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-zinc-50 hover:border-zinc-600 transition-colors font-mono"
      >
        {open ? '— Cancel' : '+ New Lead'}
      </button>

      {open && <FormPanel onClose={() => setOpen(false)} />}
    </div>
  )
}
