import DashboardShell from '../_components/DashboardShell'

const integrations = [
  { name: 'n8n',     description: 'Workflow automation and event triggers'    },
  { name: 'Discord', description: 'Approval alerts and agent notifications'   },
  { name: 'Gmail',   description: 'Outreach emails and lead follow-ups'       },
  { name: 'Notion',  description: 'Content drafts and planning docs'          },
  { name: 'OpenAI',  description: 'Fallback LLM for agent tasks'             },
  { name: 'Stripe',  description: 'Billing and API spend tracking'            },
]

const permissions = [
  { agent: 'Lead Scout',      sendEmails: true,  deploy: false, deleteFiles: false, externalApis: true  },
  { agent: 'Website Builder', sendEmails: false, deploy: true,  deleteFiles: true,  externalApis: false },
  { agent: 'Content Planner', sendEmails: false, deploy: false, deleteFiles: false, externalApis: false },
  { agent: 'Crypto Watch',    sendEmails: false, deploy: false, deleteFiles: false, externalApis: true  },
]

const notifications = [
  { label: 'Discord alerts for approvals', description: 'Ping a channel when an agent needs your review'   },
  { label: 'Daily email digest',           description: 'Morning summary of all agent activity'             },
  { label: 'Slack notifications',          description: 'Post agent status updates to a Slack channel'      },
  { label: 'Critical error alerts',        description: 'Immediate notification when an agent fails'        },
]

const spendLimits = [
  { agent: 'Lead Scout',      daily: '5.00',  monthly: '50.00'  },
  { agent: 'Website Builder', daily: '10.00', monthly: '100.00' },
  { agent: 'Content Planner', daily: '3.00',  monthly: '30.00'  },
  { agent: 'Crypto Watch',    daily: '2.00',  monthly: '20.00'  },
]

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-sm font-semibold text-zinc-50">{title}</h2>
      <p className="text-xs text-zinc-500 mt-0.5">{description}</p>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <DashboardShell>
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Settings</h1>
        <span className="text-xs text-zinc-600 font-mono">mock only</span>
      </header>

      {/* Integrations */}
      <section>
        <SectionHeader
          title="Integrations"
          description="Connect external services your agents can call."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {integrations.map((item) => (
            <div
              key={item.name}
              className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-100">{item.name}</p>
                <p className="text-xs text-zinc-500 mt-0.5 leading-snug">{item.description}</p>
              </div>
              <button
                type="button"
                disabled
                title="Connect an API to enable"
                className="shrink-0 text-xs px-3 py-1.5 rounded border border-zinc-700 text-zinc-500 cursor-not-allowed opacity-50"
              >
                Connect
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Permissions */}
      <section>
        <SectionHeader
          title="Agent Permissions"
          description="Control what each agent is allowed to do."
        />
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Agent
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Send Emails
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Deploy
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Delete Files
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    External APIs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {permissions.map((row) => (
                  <tr key={row.agent} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="px-4 py-3 font-medium text-zinc-100 whitespace-nowrap">
                      {row.agent}
                    </td>
                    {[row.sendEmails, row.deploy, row.deleteFiles, row.externalApis].map(
                      (allowed, i) => (
                        <td key={i} className="px-4 py-3 text-center">
                          <span className={allowed ? 'text-green-400' : 'text-zinc-700'}>
                            {allowed ? '✓' : '—'}
                          </span>
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section>
        <SectionHeader
          title="Notifications"
          description="Choose how and where you receive agent updates."
        />
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg divide-y divide-zinc-800">
          {notifications.map((item) => (
            <div key={item.label} className="px-4 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm text-zinc-100">{item.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{item.description}</p>
              </div>
              <div
                className="shrink-0 w-9 h-5 rounded-full bg-zinc-700 opacity-50 cursor-not-allowed"
                title="Connect an API to enable"
              />
            </div>
          ))}
        </div>
      </section>

      {/* API Spending Limits */}
      <section>
        <SectionHeader
          title="API Spending Limits"
          description="Set daily and monthly token spend caps per agent."
        />
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Agent
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Daily Limit
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Monthly Limit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {spendLimits.map((row) => (
                  <tr key={row.agent}>
                    <td className="px-4 py-3 font-medium text-zinc-100 whitespace-nowrap">
                      {row.agent}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-zinc-500">$</span>
                        <input
                          type="text"
                          readOnly
                          value={row.daily}
                          title="Connect an API to enable editing"
                          className="w-20 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-400 font-mono cursor-not-allowed focus:outline-none"
                        />
                        <span className="text-xs text-zinc-600">{'/day'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-zinc-500">$</span>
                        <input
                          type="text"
                          readOnly
                          value={row.monthly}
                          title="Connect an API to enable editing"
                          className="w-20 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-400 font-mono cursor-not-allowed focus:outline-none"
                        />
                        <span className="text-xs text-zinc-600">{'/mo'}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </DashboardShell>
  )
}
