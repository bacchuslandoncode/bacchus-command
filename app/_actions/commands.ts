'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { DbTask } from './tasks'

export type CommandState =
  | { error: string }
  | { success: true; title: string }
  | null

type ParsedCommand = {
  title: string
  priority: DbTask['priority']
  assigned_agent: string | null
}

const STRIP_PREFIXES = [
  /^create a task to\s+/i,
  /^add a task to\s+/i,
  /^remind me to\s+/i,
]

const PRIORITY_PATTERNS: Array<[RegExp, DbTask['priority']]> = [
  [/\bhigh\s+priority\b/i,   'high'  ],
  [/\bmedium\s+priority\b/i, 'medium'],
  [/\blow\s+priority\b/i,    'low'   ],
]

const AGENT_RULES: Array<[RegExp, string]> = [
  [/\b(hvac|plumbing|leads?|business(es)?)\b/i,    'Lead Scout'     ],
  [/\b(website|build|landing\s+page)\b/i,          'Website Builder'],
  [/\b(tiktok|instagram|caption|song|content)\b/i, 'Content Planner'],
  [/\b(crypto|token|coin|wallet)\b/i,              'Crypto Watch'   ],
]

function parseCommand(raw: string): ParsedCommand {
  let text = raw.trim()

  // Extract priority phrase and remove it from the working text
  let priority: DbTask['priority'] = 'medium'
  for (const [pattern, p] of PRIORITY_PATTERNS) {
    if (pattern.test(text)) {
      priority = p
      text = text.replace(pattern, '').trim()
      break
    }
  }

  // Strip common command prefixes (first match only)
  for (const prefix of STRIP_PREFIXES) {
    const stripped = text.replace(prefix, '')
    if (stripped !== text) {
      text = stripped.trim()
      break
    }
  }

  // Capitalize first letter and enforce max length
  if (text.length > 0) {
    text = text.charAt(0).toUpperCase() + text.slice(1)
  }
  text = text.slice(0, 200)

  // Match assigned agent from original raw text so keywords before the prefix still count
  let assigned_agent: string | null = null
  for (const [pattern, agent] of AGENT_RULES) {
    if (pattern.test(raw)) {
      assigned_agent = agent
      break
    }
  }

  return { title: text, priority, assigned_agent }
}

export async function runCommand(
  _prevState: CommandState,
  formData: FormData,
): Promise<CommandState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const raw = ((formData.get('command') ?? '') as string).trim()
  if (!raw) return { error: 'Please enter a command.' }

  const { title, priority, assigned_agent } = parseCommand(raw)
  if (!title) return { error: 'Could not parse a task title from that command.' }

  const { error } = await supabase.from('tasks').insert({
    user_id: user.id,
    title,
    priority,
    assigned_agent,
    description: null,
    status: 'pending',
  })

  if (error) return { error: 'Could not create task. Please try again.' }

  revalidatePath('/')
  revalidatePath('/tasks')
  return { success: true, title }
}
