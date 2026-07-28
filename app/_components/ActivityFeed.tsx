import type { Activity } from '../_data/mock'

const typeConfig: Record<Activity['type'], { bar: string; text: string }> = {
  info:    { bar: 'bg-zinc-600',   text: 'text-zinc-300'  },
  success: { bar: 'bg-green-400',  text: 'text-green-400' },
  error:   { bar: 'bg-red-400',    text: 'text-red-400'   },
  warning: { bar: 'bg-yellow-400', text: 'text-yellow-400'},
}

export default function ActivityFeed({ activities }: { activities: Activity[] }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg">
      <div className="px-4 py-3 border-b border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-50">Recent Activity</h2>
      </div>

      <ul className="divide-y divide-zinc-800">
        {activities.map((activity) => {
          const s = typeConfig[activity.type]
          return (
            <li key={activity.id} className="px-4 py-3 flex items-center gap-3">
              <span className={`w-1 rounded-full self-stretch shrink-0 ${s.bar}`} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${s.text}`}>{activity.message}</p>
                <p className="text-xs text-zinc-600 mt-0.5">{activity.agent}</p>
              </div>
              <span className="text-xs text-zinc-600 font-mono shrink-0">{activity.timestamp}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
