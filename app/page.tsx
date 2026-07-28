import DashboardShell from './_components/DashboardShell'
import AgentCard from './_components/AgentCard'
import TaskList from './_components/TaskList'
import ApprovalList from './_components/ApprovalList'
import ActivityFeed from './_components/ActivityFeed'
import CommandInput from './_components/CommandInput'
import SummaryCards from './_components/SummaryCards'
import { agents, tasks, approvals, activities } from './_data/mock'

export default function DashboardPage() {
  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Dashboard</h1>
        <span className="text-xs text-zinc-500 font-mono tracking-wider">
          BACCHUS COMMAND v0.1
        </span>
      </header>

      <CommandInput />

      <SummaryCards />

      <section>
        <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-3">
          Agents
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskList tasks={tasks} />
        <ApprovalList approvals={approvals} />
      </div>

      <ActivityFeed activities={activities} />
    </DashboardShell>
  )
}
