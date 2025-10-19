import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.VITE_SUPABASE_URL': JSON.stringify('https://zsubdznwgruqhtvilijl.supabase.co'),
    'process.env.VITE_SUPABASE_ANON_KEY': JSON.stringify('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzdWJkem53Z3J1cWh0dmlsaWpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MzQ1MzAsImV4cCI6MjA3NjMxMDUzMH0.NTIAkUE0QxIJVqAEc78d4WymzsKLrWsA9lofhcZdRsI'),
  }
})
