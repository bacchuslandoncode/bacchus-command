'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type DbLead = {
  id: string
  user_id: string
  business_name: string
  category: string | null
  city: string | null
  state: string
  website: string | null
  phone: string | null
  email: string | null
  lead_score: number | null
  website_problems: string | null
  notes: string | null
  status: 'new' | 'researching' | 'demo_ready' | 'contacted' | 'replied' | 'closed' | 'rejected'
  follow_up_date: string | null
  created_at: string
  updated_at: string
}

export type LeadFormState = { error: string } | { success: true } | null

type LeadPayload = {
  business_name: string
  category: string | null
  city: string | null
  state: string
  website: string | null
  phone: string | null
  email: string | null
  lead_score: number | null
  website_problems: string | null
  notes: string | null
  status: DbLead['status']
  follow_up_date: string | null
}

type BuildResult = { ok: true; data: LeadPayload } | { ok: false; error: string }

const VALID_STATUSES: ReadonlyArray<DbLead['status']> = [
  'new',
  'researching',
  'demo_ready',
  'contacted',
  'replied',
  'closed',
  'rejected',
]

function str(formData: FormData, key: string): string {
  return ((formData.get(key) ?? '') as string).trim()
}

function parseScore(raw: string): { value: number | null; error: string | null } {
  if (!raw) return { value: null, error: null }
  const n = parseInt(raw, 10)
  if (isNaN(n) || n < 0 || n > 100) {
    return { value: null, error: 'Lead score must be between 0 and 100.' }
  }
  return { value: n, error: null }
}

function buildPayload(formData: FormData): BuildResult {
  const business_name = str(formData, 'business_name')
  if (!business_name) return { ok: false, error: 'Business name is required.' }

  const status = str(formData, 'status') as DbLead['status']
  if (!VALID_STATUSES.includes(status)) return { ok: false, error: 'Invalid status.' }

  const { value: lead_score, error: scoreError } = parseScore(str(formData, 'lead_score'))
  if (scoreError) return { ok: false, error: scoreError }

  return {
    ok: true,
    data: {
      business_name,
      category: str(formData, 'category') || null,
      city: str(formData, 'city') || null,
      state: str(formData, 'state') || 'AZ',
      website: str(formData, 'website') || null,
      phone: str(formData, 'phone') || null,
      email: str(formData, 'email') || null,
      lead_score,
      website_problems: str(formData, 'website_problems') || null,
      notes: str(formData, 'notes') || null,
      status,
      follow_up_date: str(formData, 'follow_up_date') || null,
    },
  }
}

export async function createLead(
  _prevState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const result = buildPayload(formData)
  if (!result.ok) return { error: result.error }

  const { error } = await supabase
    .from('leads')
    .insert({ user_id: user.id, ...result.data })

  if (error) return { error: 'Could not create lead. Please try again.' }

  revalidatePath('/leads')
  return { success: true }
}

export async function updateLead(
  _prevState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const id = str(formData, 'id')
  if (!id) return { error: 'Could not identify lead.' }

  const result = buildPayload(formData)
  if (!result.ok) return { error: result.error }

  const { error } = await supabase
    .from('leads')
    .update({ ...result.data, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: 'Could not update lead. Please try again.' }

  revalidatePath('/leads')
  return { success: true }
}

export async function updateLeadStatus(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  await supabase
    .from('leads')
    .update({
      status: formData.get('status') as DbLead['status'],
      updated_at: new Date().toISOString(),
    })
    .eq('id', formData.get('id') as string)
    .eq('user_id', user.id)

  revalidatePath('/leads')
}

export async function deleteLead(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  await supabase
    .from('leads')
    .delete()
    .eq('id', formData.get('id') as string)
    .eq('user_id', user.id)

  revalidatePath('/leads')
}
