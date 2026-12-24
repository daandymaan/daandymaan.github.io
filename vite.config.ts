import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 'mpa' makes the local preview answer 404 for unknown addresses instead of showing Home.
export default defineConfig({ plugins: [react()], appType: 'mpa' })
