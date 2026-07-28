'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type DbTask = {
  id: string
  user_id: string
  title: string
  description: string | null
  status: 'pending' | 'in_progress' | 'completed' | 'failed'
  priority: 'low' | 'medium' | 'high'
  assigned_agent: string | null
  created_at: string
  updated_at: string
  result: string | null
  error_message: string | null
  started_at: string | null
  completed_at: string | null
}

export type TaskFormState = { error: string } | { success: true } | null

export async function createTask(
  _prevState: TaskFormState,
  formData: FormData,
): Promise<TaskFormState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const title = ((formData.get('title') ?? '') as string).trim()
  if (!title) return { error: 'Title is required.' }

  const description = ((formData.get('description') ?? '') as string).trim() || null
  const priority = formData.get('priority') as DbTask['priority']
  const assigned_agent = ((formData.get('assigned_agent') ?? '') as string).trim() || null

  const { error } = await supabase.from('tasks').insert({
    user_id: user.id,
    title,
    description,
    priority,
    assigned_agent,
    status: 'pending',
  })

  if (error) return { error: 'Could not create task. Please try again.' }

  revalidatePath('/tasks')
  return { success: true }
}

export async function updateTaskStatus(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  await supabase
    .from('tasks')
    .update({
      status: formData.get('status') as DbTask['status'],
      updated_at: new Date().toISOString(),
    })
    .eq('id', formData.get('id') as string)
    .eq('user_id', user.id)

  revalidatePath('/tasks')
}

export async function deleteTask(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  await supabase
    .from('tasks')
    .delete()
    .eq('id', formData.get('id') as string)
    .eq('user_id', user.id)

  revalidatePath('/tasks')
}
