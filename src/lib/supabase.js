import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_KEY

if (!url || !key) throw new Error('.env에 Supabase URL과 KEY를 설정하세요.')

export const supabase = createClient(url, key)
