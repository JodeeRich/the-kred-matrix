import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://kefbyggaxcbccxcrbgry.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZmJ5Z2dheGNiY2N4Y3JiZ3J5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEyMDU2MzUsImV4cCI6MjA4Njc4MTYzNX0.fNqV2a-6dMLGUPVDqXjYO2L0g5b0wbq34mD18rvc5ng'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
