// server/config.ts
import dotenv from 'dotenv'
import path from 'path'
import fs from 'fs'

// Carregar variáveis de ambiente do arquivo .env.local se existir
const envLocalPath = path.resolve(process.cwd(), '.env.local')
if (fs.existsSync(envLocalPath)) {
  dotenv.config({ path: envLocalPath })
  console.log('Carregado .env.local')
} else {
  // Carregar variáveis de ambiente do arquivo .env
  dotenv.config()
  console.log('Carregado .env')
}

export const config = {
  supabaseUrl: process.env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: process.env.VITE_SUPABASE_ANON_KEY || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
}