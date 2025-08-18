// server/db.ts
import { createClient } from '@supabase/supabase-js'
import { config } from './config'

// Obter variáveis de ambiente do arquivo de configuração
const supabaseUrl = config.supabaseUrl
const supabaseServiceRoleKey = config.supabaseServiceRoleKey

console.log('SUPABASE_URL:', supabaseUrl)

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY devem ser definidos no arquivo .env')
}

// Criar cliente Supabase com service role key para acesso administrativo
export const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  }
})