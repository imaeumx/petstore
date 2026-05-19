/**
 * Pet Service API Client
 * 
 * Provides methods to fetch pet data from the backend API.
 * Base URL: /henson/api/v1
 */

const API_PATH = '/henson/api/v1'
const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL || API_PATH
const normalizedApiBaseUrl = configuredApiBaseUrl.replace(/\/$/, '')
const API_BASE_URL = normalizedApiBaseUrl.endsWith(API_PATH)
  ? normalizedApiBaseUrl
  : `${normalizedApiBaseUrl}${API_PATH}`

export interface Pet {
  id: number
  name: string
  type: string
  summary?: string
  description?: string
  image_url?: string
}

export interface PetDetail extends Pet {
  created_at?: string
}

export interface PetListResponse {
  pets: Pet[]
}

export interface ErrorResponse {
  status: number
  message: string
  detail: string
}

/**
 * Fetch all pets or filter by type
 * @param type - Optional pet type to filter by (e.g., 'dogs', 'cats')
 * @returns Promise resolving to array of Pet objects
 * @throws Error if API call fails or type is invalid
 */
export async function getAllPets(type?: string): Promise<Pet[]> {
  try {
    const url = type
      ? `${API_BASE_URL}/pets?type=${encodeURIComponent(type)}`
      : `${API_BASE_URL}/pets`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      // Handle error responses with detail message
      let errorMessage = `API Error: ${response.status} ${response.statusText}`
      try {
        const errorData: ErrorResponse = await response.json()
        if (errorData.detail) {
          errorMessage = errorData.detail
        } else if (errorData.message) {
          errorMessage = errorData.message
        }
      } catch {
        // If response is not JSON, use default error message
      }
      throw new Error(errorMessage)
    }

    const data: PetListResponse = await response.json()
    return data.pets || []
  } catch (error) {
    console.error('Error fetching pets:', error)
    throw error
  }
}

/**
 * Fetch a single pet by ID with full details
 * @param id - Pet ID
 * @returns Promise resolving to a PetDetail object
 * @throws Error if API call fails or pet is not found
 */
export async function getPetById(id: number): Promise<PetDetail> {
  try {
    const url = `${API_BASE_URL}/pets/${id}`
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Pet not found')
      }
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error fetching pet ${id}:`, error)
    throw error
  }
}
