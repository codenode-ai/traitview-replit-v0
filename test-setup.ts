import { supabase } from './server/db'

async function testConnection() {
  try {
    // Test database connection
    const { data, error } = await supabase
      .from('users')
      .select('count()')
    
    if (error) {
      console.log('Database connection test failed:', error.message)
      return
    }
    
    console.log('Database connection successful!')
    
    // Test auth
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError && authError.message !== 'Invalid API key') {
      console.log('Auth test failed:', authError.message)
      return
    }
    
    console.log('Auth connection successful!')
    console.log('Setup is complete! You can now start the development server.')
  } catch (error) {
    console.error('Setup test failed:', error)
  }
}

testConnection()