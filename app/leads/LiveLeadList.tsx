'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import {
  updateLeadStatus,
  updateLead,
  deleteLead,
  type DbLead,
  type LeadFormState,
} from '@/app/_actions/leads'

const statusConfig: Record<DbLead['status'], { badge: string; label: string }> = {
  new:         { badge: 'bg-zinc-400/10 text-zinc-400',       label: 'New'        },
  researching: { badge: 'bg-blue-400/10 text-blue-400',       label: 'Researching'},
  demo_ready:  { badge: 'bg-purple-400/10 text-purple-400',   label: 'Demo Ready' },
  contacted:   { badge: 'bg-yellow-400/10 text-yellow-400',   label: 'Contacted'  },
  replied:     { badge: 'bg-green-400/10 text-green-400',     label: 'Replied'    },
  closed:      { badge: 'bg-emerald-400/10 text-emerald-400', label: 'Closed'     },
  rejected:    { badge: 'bg-red-400/10 text-red-400',         label: 'Rejected'   },
}

const INPUT = 'w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500'
const TEXTAREA = `${INPUT} resize-none`

function scoreColor(score: number): string {
  if (score >= 70) return 'text-green-400'
  if (score >= 40) return 'text-yellow-400'
  return 'text-red-400'
}

function formatFollowUpDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function websiteHref(url: string): string {
  return /^https?:\/\//.test(url) ? url : `https://${url}`
}

function LeadEditPanel({ lead, onClose }: { lead: DbLead; onClose: () => void }) {
  const [state, action, pending] = useActionState<LeadFormState, FormData>(updateLead, null)

  if (state && 'success' in state) {
    return (
      <div className="mt-3 pt-3 border-t border-zinc-800 flex items-center justify-between gap-4">
        <p className="text-sm text-green-400">Lead updated.</p>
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
    <div className="mt-3 pt-3 border-t border-zinc-800">
      <form action={action} className="space-y-3">
        <input type="hidden" name="id" value={lead.id} />

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">
            Business Name <span className="text-red-400">*</span>
          </label>
          <input
            name="business_name"
            type="text"
            required
            maxLength={200}
            defaultValue={lead.business_name}
            className={INPUT}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Category</label>
            <input
              name="category"
              type="text"
              maxLength={100}
              defaultValue={lead.category ?? ''}
              className={INPUT}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">City</label>
            <input
              name="city"
              type="text"
              maxLength={100}
              defaultValue={lead.city ?? ''}
              className={INPUT}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">State</label>
            <input
              name="state"
              type="text"
              maxLength={50}
              defaultValue={lead.state}
              className={INPUT}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Website</label>
            <input
              name="website"
              type="text"
              maxLength={200}
              defaultValue={lead.website ?? ''}
              className={INPUT}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Phone</label>
            <input
              name="phone"
              type="text"
              maxLength={50}
              defaultValue={lead.phone ?? ''}
              className={INPUT}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email</label>
            <input
              name="email"
              type="email"
              maxLength={200}
              defaultValue={lead.email ?? ''}
              className={INPUT}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Score (0–100)</label>
            <input
              name="lead_score"
              type="number"
              min={0}
              max={100}
              defaultValue={lead.lead_score !== null ? String(lead.lead_score) : ''}
              className={INPUT}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Status</label>
            <select
              name="status"
              defaultValue={lead.status}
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
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Follow-up Date</label>
            <input
              name="follow_up_date"
              type="date"
              defaultValue={lead.follow_up_date ?? ''}
              className={`${INPUT} [color-scheme:dark]`}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">Website Problems</label>
          <textarea
            name="website_problems"
            rows={2}
            defaultValue={lead.website_problems ?? ''}
            className={TEXTAREA}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">Notes</label>
          <textarea
            name="notes"
            rows={2}
            defaultValue={lead.notes ?? ''}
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
            {pending ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function LiveLeadList({ leads }: { leads: DbLead[] }) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [editingId, setEditingId] = useState<string | null>(null)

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

  if (leads.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
        <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-50">Leads</h2>
          <span className="text-xs text-zinc-500">0 total</span>
        </div>
        <div className="px-4 py-12 text-center">
          <p className="text-sm text-zinc-500">No leads yet — create your first one above.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-50">Leads</h2>
        <span className="text-xs text-zinc-500">{leads.length} total</span>
      </div>

      <ul className="divide-y divide-zinc-800">
        {leads.map((lead) => {
          const s = statusConfig[lead.status]
          const isExpanded = expandedIds.has(lead.id)
          const isEditing = editingId === lead.id

          const locationParts = [
            lead.city,
            lead.state,
          ].filter(Boolean).join(', ')
          const subtextParts = [
            lead.category,
            locationParts,
          ].filter(Boolean).join(' · ')

          return (
            <li key={lead.id} className="px-4 py-3">
              {/* Compact row */}
              <div className="flex items-start gap-4">
                {/* Left column */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-100 truncate">{lead.business_name}</p>
                  {subtextParts && (
                    <p className="text-xs text-zinc-400 mt-0.5 truncate">{subtextParts}</p>
                  )}
                  {lead.follow_up_date && (
                    <p className="text-xs text-zinc-600 mt-0.5">
                      Follow-up: {formatFollowUpDate(lead.follow_up_date)}
                    </p>
                  )}
                </div>

                {/* Right column */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  {/* Score + status badge + delete */}
                  <div className="flex items-center gap-2">
                    {lead.lead_score !== null && (
                      <span className={`text-xs font-mono font-medium ${scoreColor(lead.lead_score)}`}>
                        {lead.lead_score}
                      </span>
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                      {s.label}
                    </span>
                    <form action={deleteLead}>
                      <input type="hidden" name="id" value={lead.id} />
                      <button
                        type="submit"
                        title="Delete lead"
                        className="text-zinc-600 hover:text-red-400 transition-colors text-base leading-none"
                      >
                        &times;
                      </button>
                    </form>
                  </div>

                  {/* Inline status select */}
                  <form action={updateLeadStatus}>
                    <input type="hidden" name="id" value={lead.id} />
                    <select
                      key={lead.status}
                      name="status"
                      defaultValue={lead.status}
                      onChange={(e) => e.currentTarget.form?.requestSubmit()}
                      className="text-xs bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-600 cursor-pointer"
                    >
                      <option value="new">New</option>
                      <option value="researching">Researching</option>
                      <option value="demo_ready">Demo Ready</option>
                      <option value="contacted">Contacted</option>
                      <option value="replied">Replied</option>
                      <option value="closed">Closed</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </form>

                  {/* Details + Edit buttons (hidden while editing) */}
                  {!isEditing && (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(lead.id)}
                        className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors font-mono"
                      >
                        {isExpanded ? 'Details ↑' : 'Details ↓'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(lead.id)}
                        className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors font-mono"
                      >
                        Edit
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Detail panel (visible when expanded and not editing) */}
              {isExpanded && !isEditing && (
                <div className="mt-3 pt-3 border-t border-zinc-800 space-y-2">
                  <div className="flex flex-wrap gap-x-6 gap-y-1">
                    {lead.website && (
                      <span className="text-xs">
                        <span className="text-zinc-600">Web </span>
                        <a
                          href={websiteHref(lead.website)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          {lead.website}
                        </a>
                      </span>
                    )}
                    {lead.phone && (
                      <span className="text-xs">
                        <span className="text-zinc-600">Phone </span>
                        <a href={`tel:${lead.phone}`} className="text-zinc-400 hover:text-zinc-200 transition-colors">
                          {lead.phone}
                        </a>
                      </span>
                    )}
                    {lead.email && (
                      <span className="text-xs">
                        <span className="text-zinc-600">Email </span>
                        <a href={`mailto:${lead.email}`} className="text-zinc-400 hover:text-zinc-200 transition-colors">
                          {lead.email}
                        </a>
                      </span>
                    )}
                  </div>
                  {lead.website_problems && (
                    <div>
                      <p className="text-xs text-zinc-600 mb-0.5">Website problems</p>
                      <p className="text-xs text-zinc-400 whitespace-pre-wrap">{lead.website_problems}</p>
                    </div>
                  )}
                  {lead.notes && (
                    <div>
                      <p className="text-xs text-zinc-600 mb-0.5">Notes</p>
                      <p className="text-xs text-zinc-400 whitespace-pre-wrap">{lead.notes}</p>
                    </div>
                  )}
                  <p className="text-xs text-zinc-700">Added {formatDate(lead.created_at)}</p>
                </div>
              )}

              {/* Edit panel */}
              {isEditing && (
                <LeadEditPanel lead={lead} onClose={() => setEditingId(null)} />
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
