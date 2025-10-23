// API service for connecting frontend with backend
import { config } from './config'

const API_BASE_URL = config.apiUrl

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
  count?: number
  error?: string
  errors?: string[]
}

export interface IncomeApiData {
  _id: string
  incomeSource: string
  amount: number
  interestRate: number
  formattedAmount: string
  formattedInterestRate: string
  createdAt: string
  updatedAt: string
}

export interface CreateIncomeRequest {
  incomeSource: string
  amount: number
  interestRate: number
}

export interface UpdateIncomeRequest {
  incomeSource?: string
  amount?: number
  interestRate?: number
}

export interface AssetApiData {
  _id: string
  name: string
  assetType: string
  currentValue: number
  interestRate: number
  formattedCurrentValue: string
  formattedInterestRate: string
  createdAt: string
  updatedAt: string
}

export interface CreateAssetRequest {
  name: string
  assetType: string
  currentValue: number
  interestRate: number
}

export interface UpdateAssetRequest {
  name?: string
  assetType?: string
  currentValue?: number
  interestRate?: number
}

export interface LiabilityApiData {
  _id: string
  name: string
  type: string
  balance: number
  rate: number
  formattedBalance: string
  formattedRate: string
  createdAt: string
  updatedAt: string
}

export interface CreateLiabilityRequest {
  name: string
  type: string
  balance: number
  rate: number
}

export interface UpdateLiabilityRequest {
  name?: string
  type?: string
  balance?: number
  rate?: number
}

export interface CreditCardApiData {
  _id: string
  name: string
  balance: number
  apr: number
  creditLimit: number
  formattedBalance: string
  formattedAPR: string
  formattedCreditLimit: string
  availableCredit: number
  formattedAvailableCredit: string
  creditUtilization: string
  createdAt: string
  updatedAt: string
}

export interface CreateCreditCardRequest {
  name: string
  balance: number
  apr: number
  creditLimit: number
}

export interface UpdateCreditCardRequest {
  name?: string
  balance?: number
  apr?: number
  creditLimit?: number
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Income API methods
  async getIncomes(): Promise<ApiResponse<IncomeApiData[]>> {
    return this.request<IncomeApiData[]>('/incomes')
  }

  async getIncomeById(id: string): Promise<ApiResponse<IncomeApiData>> {
    return this.request<IncomeApiData>(`/incomes/${id}`)
  }

  async createIncome(data: CreateIncomeRequest): Promise<ApiResponse<IncomeApiData>> {
    return this.request<IncomeApiData>('/incomes', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateIncome(id: string, data: UpdateIncomeRequest): Promise<ApiResponse<IncomeApiData>> {
    return this.request<IncomeApiData>(`/incomes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteIncome(id: string): Promise<ApiResponse<IncomeApiData>> {
    return this.request<IncomeApiData>(`/incomes/${id}`, {
      method: 'DELETE',
    })
  }

  // Asset API methods
  async getAssets(): Promise<ApiResponse<AssetApiData[]>> {
    return this.request<AssetApiData[]>('/assets')
  }

  async getAssetById(id: string): Promise<ApiResponse<AssetApiData>> {
    return this.request<AssetApiData>(`/assets/${id}`)
  }

  async createAsset(data: CreateAssetRequest): Promise<ApiResponse<AssetApiData>> {
    return this.request<AssetApiData>('/assets', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateAsset(id: string, data: UpdateAssetRequest): Promise<ApiResponse<AssetApiData>> {
    return this.request<AssetApiData>(`/assets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteAsset(id: string): Promise<ApiResponse<AssetApiData>> {
    return this.request<AssetApiData>(`/assets/${id}`, {
      method: 'DELETE',
    })
  }

  // Liability API methods
  async getLiabilities(): Promise<ApiResponse<LiabilityApiData[]>> {
    return this.request<LiabilityApiData[]>('/liabilities')
  }

  async getLiabilityById(id: string): Promise<ApiResponse<LiabilityApiData>> {
    return this.request<LiabilityApiData>(`/liabilities/${id}`)
  }

  async createLiability(data: CreateLiabilityRequest): Promise<ApiResponse<LiabilityApiData>> {
    return this.request<LiabilityApiData>('/liabilities', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateLiability(id: string, data: UpdateLiabilityRequest): Promise<ApiResponse<LiabilityApiData>> {
    return this.request<LiabilityApiData>(`/liabilities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteLiability(id: string): Promise<ApiResponse<LiabilityApiData>> {
    return this.request<LiabilityApiData>(`/liabilities/${id}`, {
      method: 'DELETE',
    })
  }

  // Credit Card API methods
  async getCreditCards(): Promise<ApiResponse<CreditCardApiData[]>> {
    return this.request<CreditCardApiData[]>('/credit-cards')
  }

  async getCreditCardById(id: string): Promise<ApiResponse<CreditCardApiData>> {
    return this.request<CreditCardApiData>(`/credit-cards/${id}`)
  }

  async createCreditCard(data: CreateCreditCardRequest): Promise<ApiResponse<CreditCardApiData>> {
    return this.request<CreditCardApiData>('/credit-cards', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateCreditCard(id: string, data: UpdateCreditCardRequest): Promise<ApiResponse<CreditCardApiData>> {
    return this.request<CreditCardApiData>(`/credit-cards/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteCreditCard(id: string): Promise<ApiResponse<CreditCardApiData>> {
    return this.request<CreditCardApiData>(`/credit-cards/${id}`, {
      method: 'DELETE',
    })
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<any>> {
    return this.request<any>('/health')
  }
}

export const apiService = new ApiService()
