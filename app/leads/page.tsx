import DashboardShell from '../_components/DashboardShell'
import { createClient } from '@/lib/supabase/server'
import { type DbLead } from '@/app/_actions/leads'
import LiveLeadList from './LiveLeadList'
import LeadForm from './LeadForm'

const chipStyles = [
  'border-zinc-700 text-zinc-400',
  'border-zinc-700 text-zinc-500',
  'border-blue-800 text-blue-400 bg-blue-400/5',
  'border-purple-800 text-purple-400 bg-purple-400/5',
  'border-yellow-800 text-yellow-400 bg-yellow-400/5',
  'border-green-800 text-green-400 bg-green-400/5',
  'border-emerald-800 text-emerald-400 bg-emerald-400/5',
  'border-red-800 text-red-400 bg-red-400/5',
]

export default async function LeadsPage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })

  const leads = (data ?? []) as DbLead[]

  const chips = [
    { label: `All (${leads.length})`,                                                          style: chipStyles[0] },
    { label: `New (${leads.filter((l) => l.status === 'new').length})`,                        style: chipStyles[1] },
    { label: `Researching (${leads.filter((l) => l.status === 'researching').length})`,        style: chipStyles[2] },
    { label: `Demo Ready (${leads.filter((l) => l.status === 'demo_ready').length})`,          style: chipStyles[3] },
    { label: `Contacted (${leads.filter((l) => l.status === 'contacted').length})`,            style: chipStyles[4] },
    { label: `Replied (${leads.filter((l) => l.status === 'replied').length})`,                style: chipStyles[5] },
    { label: `Closed (${leads.filter((l) => l.status === 'closed').length})`,                  style: chipStyles[6] },
    { label: `Rejected (${leads.filter((l) => l.status === 'rejected').length})`,              style: chipStyles[7] },
  ]

  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Leads</h1>
        <span className="text-xs text-zinc-500 font-mono">{leads.length} total</span>
      </header>

      {error && (
        <div className="bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
          <p className="text-xs text-red-400">Could not load leads — {error.message}</p>
        </div>
      )}

      <LeadForm />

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

      <LiveLeadList leads={leads} />
    </DashboardShell>
  )
}
