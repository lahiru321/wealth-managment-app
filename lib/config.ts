// Configuration for the application
export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/api',
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4001',
} as const
