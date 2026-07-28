import DashboardShell from '../_components/DashboardShell'
import ApprovalList from '../_components/ApprovalList'
import { approvals } from '../_data/mock'

export default function ApprovalsPage() {
  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Approvals</h1>
        <span className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded-full font-medium">
          {approvals.length} pending
        </span>
      </header>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex items-start gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
        <p className="text-xs text-zinc-400 leading-relaxed">
          Agents below are paused and waiting for your review. Approve or reject each action before they can continue.
          Actions are mock only — connect an API to enable real approvals.
        </p>
      </div>

      <ApprovalList approvals={approvals} />
    </DashboardShell>
  )
}
