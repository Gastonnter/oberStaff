import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our contact form
export interface ContactSubmission {
  id?: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  comments?: string
  smsConsent: boolean
  timestamp: string
  created_at?: string
}
