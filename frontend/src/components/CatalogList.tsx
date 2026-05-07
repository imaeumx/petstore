import React from 'react'
import { Box, Grid, Typography } from '@mui/material'
import { Pet } from '../services/petService'
import PetCard from './PetCard'

interface CatalogListProps {
  pets: Pet[]
  selectedType?: string | null
}

/**
 * CatalogList Component
 * 
 * Displays pets in a responsive grid layout using Tailwind CSS and MUI Grid.
 * Shows an appropriate empty state message when no pets are available,
 * either because the catalog is empty or the filter found no results.
 */
export default function CatalogList({ pets, selectedType }: CatalogListProps) {
  if (pets.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        {selectedType ? (
          <Typography variant="h6" color="text.secondary">
            No pets found for type &quot;{selectedType}&quot;.
            <br />
            Try selecting a different type or view all pets.
          </Typography>
        ) : (
          <Typography variant="h6" color="text.secondary">
            No pets available in the catalog.
          </Typography>
        )}
      </Box>
    )
  }

  return (
    <Grid container spacing={3}>
      {pets.map((pet) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          key={pet.id}
          sx={{
            '@media (max-width: 600px)': {
              width: '100%',
            },
          }}
        >
          <PetCard pet={pet} />
        </Grid>
      ))}
    </Grid>
  )
}
