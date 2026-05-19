import React, { useEffect, useState } from 'react'
import { Box, CircularProgress, Alert } from '@mui/material'
import { getAllPets, Pet } from '../services/petService'
import CatalogList from '../components/CatalogList'
import PetTypeFilter from '../components/PetTypeFilter'

/**
 * PetBrowse Page Component
 * 
 * Main page for browsing the pet catalog. Fetches pets on mount and when
 * the selected type filter changes. Handles loading, error, and empty states.
 * 
 * User Story 2: Filter by Type
 * - Allows user to select a pet type from dropdown
 * - Re-fetches pets when type changes
 * - Shows appropriate error messages for invalid types
 */
export default function PetBrowse() {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedType, setSelectedType] = useState<string | null>(null)

  // Fetch pets when selectedType changes
  useEffect(() => {
    fetchPets()
  }, [selectedType])

  const fetchPets = async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await getAllPets(selectedType || undefined)
      setPets(data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load pets'
      setError(errorMessage)
      setPets([])
    } finally {
      setLoading(false)
    }
  }

  const handleTypeChange = (type: string | null) => {
    setSelectedType(type)
  }

  return (
    <Box>
      <PetTypeFilter
        selectedType={selectedType}
        onTypeChange={handleTypeChange}
        error={error}
      />

      {/* Loading State */}
      {loading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            py: 8,
            border: '1px solid #dbe3ef',
            borderRadius: 2,
            backgroundColor: '#ffffff',
          }}
        >
          <CircularProgress sx={{ color: '#2563eb' }} />
        </Box>
      ) : error ? (
        /* Error State */
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : (
        /* Catalog Display */
        <CatalogList pets={pets} selectedType={selectedType} />
      )}
    </Box>
  )
}
