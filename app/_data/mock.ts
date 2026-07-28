export type AgentStatus = 'running' | 'idle' | 'error' | 'waiting'

export interface Agent {
  id: string
  name: string
  status: AgentStatus
  task: string
  lastSeen: string
  tokensUsed: number
}

export interface Task {
  id: string
  title: string
  agent: string
  status: 'pending' | 'in_progress' | 'completed' | 'failed'
  created: string
  priority: 'high' | 'medium' | 'low'
}

export interface Approval {
  id: string
  title: string
  description: string
  agent: string
  requestedAt: string
  type: 'file_write' | 'api_call' | 'deploy' | 'delete'
}

export interface Activity {
  id: string
  message: string
  agent: string
  timestamp: string
  type: 'info' | 'success' | 'error' | 'warning'
}

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Lead Scout',
    status: 'running',
    task: 'Scanning Google Maps for Phoenix HVAC businesses',
    lastSeen: '2s ago',
    tokensUsed: 38200,
  },
  {
    id: '2',
    name: 'Website Builder',
    status: 'running',
    task: 'Building plumbing demo site for client review',
    lastSeen: '12s ago',
    tokensUsed: 54600,
  },
  {
    id: '3',
    name: 'Content Planner',
    status: 'idle',
    task: 'Awaiting content brief',
    lastSeen: '3m ago',
    tokensUsed: 19100,
  },
  {
    id: '4',
    name: 'Crypto Watch',
    status: 'waiting',
    task: 'Watchlisted token down 40% — alert pending approval',
    lastSeen: '45s ago',
    tokensUsed: 7800,
  },
]

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Find Phoenix HVAC leads',
    agent: 'Lead Scout',
    status: 'in_progress',
    created: '18m ago',
    priority: 'high',
  },
  {
    id: '2',
    title: 'Build plumbing website demo',
    agent: 'Website Builder',
    status: 'in_progress',
    created: '1h ago',
    priority: 'high',
  },
  {
    id: '3',
    title: 'Draft TikTok hooks for BACCHUS',
    agent: 'Content Planner',
    status: 'pending',
    created: '2h ago',
    priority: 'medium',
  },
  {
    id: '4',
    title: 'Review DJ follow-ups',
    agent: 'Content Planner',
    status: 'completed',
    created: '4h ago',
    priority: 'low',
  },
  {
    id: '5',
    title: 'Analyze watchlisted token risk',
    agent: 'Crypto Watch',
    status: 'pending',
    created: '45m ago',
    priority: 'high',
  },
  {
    id: '6',
    title: 'Schedule content calendar — July',
    agent: 'Content Planner',
    status: 'completed',
    created: '1d ago',
    priority: 'medium',
  },
]

export const approvals: Approval[] = [
  {
    id: '1',
    title: 'Deploy website preview',
    description: 'Website Builder wants to publish a preview of the plumbing site to a staging URL.',
    agent: 'Website Builder',
    requestedAt: '5m ago',
    type: 'deploy',
  },
  {
    id: '2',
    title: 'Send outreach email',
    description: 'Lead Scout wants to send an intro email to 12 HVAC businesses found in Phoenix.',
    agent: 'Lead Scout',
    requestedAt: '9m ago',
    type: 'api_call',
  },
  {
    id: '3',
    title: 'Approve content draft',
    description: 'Content Planner created a TikTok script for BACCHUS — ready for review before posting.',
    agent: 'Content Planner',
    requestedAt: '1h ago',
    type: 'file_write',
  },
  {
    id: '4',
    title: 'Review crypto alert',
    description: 'Crypto Watch flagged a 40% drawdown on a watchlisted token. Approve to send Discord alert.',
    agent: 'Crypto Watch',
    requestedAt: '45m ago',
    type: 'api_call',
  },
]

export const activities: Activity[] = [
  {
    id: '1',
    message: 'Found 23 Phoenix HVAC businesses via Google Maps',
    agent: 'Lead Scout',
    timestamp: '8m ago',
    type: 'success',
  },
  {
    id: '2',
    message: 'Started plumbing website build — homepage layout complete',
    agent: 'Website Builder',
    timestamp: '1h ago',
    type: 'info',
  },
  {
    id: '3',
    message: 'Watchlisted token down 40% — alert triggered',
    agent: 'Crypto Watch',
    timestamp: '45m ago',
    type: 'warning',
  },
  {
    id: '4',
    message: 'DJ follow-up review completed and filed',
    agent: 'Content Planner',
    timestamp: '4h ago',
    type: 'success',
  },
  {
    id: '5',
    message: 'Requested approval: Deploy website preview to staging',
    agent: 'Website Builder',
    timestamp: '5m ago',
    type: 'warning',
  },
  {
    id: '6',
    message: 'Outreach email to 12 HVAC leads queued — awaiting approval',
    agent: 'Lead Scout',
    timestamp: '9m ago',
    type: 'warning',
  },
  {
    id: '7',
    message: 'TikTok hook draft for BACCHUS ready for review',
    agent: 'Content Planner',
    timestamp: '2h ago',
    type: 'info',
  },
  {
    id: '8',
    message: 'July content calendar scheduled and saved',
    agent: 'Content Planner',
    timestamp: '1d ago',
    type: 'success',
  },
]
