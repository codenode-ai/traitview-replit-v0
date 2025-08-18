// client/src/lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

// Verificar se estamos no ambiente do navegador
const isBrowser = typeof window !== 'undefined'

// Para ambiente de desenvolvimento com Vite, usamos import.meta.env
// Variáveis com prefixo VITE_ são acessíveis no frontend
const supabaseUrl = isBrowser ? import.meta.env.VITE_SUPABASE_URL || '' : ''
const supabaseAnonKey = isBrowser ? import.meta.env.VITE_SUPABASE_ANON_KEY || '' : ''

// Verificar se as variáveis estão definidas
if (!supabaseUrl || !supabaseAnonKey) {
  if (isBrowser) {
    console.warn('SUPABASE_URL e/ou SUPABASE_ANON_KEY não estão definidos. Algumas funcionalidades podem não funcionar corretamente.')
    console.warn('Certifique-se de que você configurou corretamente o arquivo .env')
  }
}

export const supabase = isBrowser ? createClient(supabaseUrl, supabaseAnonKey) : null