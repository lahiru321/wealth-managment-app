// Test script to verify backend API connection
import { apiService } from './api'

export async function testBackendConnection() {
  try {
    console.log('Testing backend connection...')
    
    // Test health check
    const healthResponse = await apiService.healthCheck()
    console.log('Health check:', healthResponse)
    
    if (healthResponse.success) {
      console.log('✅ Backend is running and accessible')
      
      // Test income endpoints
      const incomesResponse = await apiService.getIncomes()
      console.log('Income data:', incomesResponse)
      
      return true
    } else {
      console.log('❌ Backend health check failed')
      return false
    }
  } catch (error) {
    console.error('❌ Backend connection failed:', error)
    return false
  }
}

// Test function for development
export async function testCreateIncome() {
  try {
    const testIncome = {
      incomeSource: 'Test Salary',
      amount: 5000,
      interestRate: 0
    }
    
    console.log('Creating test income...')
    const response = await apiService.createIncome(testIncome)
    console.log('Create income response:', response)
    
    return response
  } catch (error) {
    console.error('❌ Test create income failed:', error)
    throw error
  }
}
