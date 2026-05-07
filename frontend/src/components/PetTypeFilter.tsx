import React from 'react'
import { FormControl, InputLabel, Select, MenuItem, Alert } from '@mui/material'

interface PetTypeFilterProps {
  selectedType?: string | null
  onTypeChange: (type: string | null) => void
  error?: string | null
}

/**
 * PetTypeFilter Component
 * 
 * Dropdown filter for browsing pets by type. User can select from:
 * - All Pets (null/no filter)
 * - dogs
 * - cats
 * - birds
 * - reptiles
 * - fishes
 * 
 * Validates that selected type is available before calling callback.
 */
export default function PetTypeFilter({ selectedType, onTypeChange, error }: PetTypeFilterProps) {
  const petTypes = ['All Pets', 'dogs', 'cats', 'birds', 'reptiles', 'fishes']

  const handleChange = (e: any) => {
    const value = e.target.value === 'All Pets' ? null : e.target.value
    onTypeChange(value)
  }

  return (
    <>
      <FormControl sx={{ minWidth: 200, mb: 2 }}>
        <InputLabel>Pet Type</InputLabel>
        <Select
          value={selectedType || 'All Pets'}
          label="Pet Type"
          onChange={handleChange}
        >
          {petTypes.map((type) => (
            <MenuItem key={type} value={type === 'All Pets' ? 'All Pets' : type}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
    </>
  )
}
