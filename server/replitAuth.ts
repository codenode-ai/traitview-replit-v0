import { supabase } from '@/lib/supabaseClient'

export async function getUserFromToken(token: string) {
  const { data: { user }, error } = await supabase.auth.getUser(token)
  
  if (error) {
    throw new Error('Unauthorized')
  }
  
  return user
}

export function isAuthenticated(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  
  const token = authHeader.substring(7)
  
  getUserFromToken(token)
    .then(user => {
      req.user = user
      next()
    })
    .catch(() => {
      res.status(401).json({ message: 'Unauthorized' })
    })
}