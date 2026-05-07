import React from 'react'
import { Card, CardMedia, CardContent, CardActions, Typography, Chip, Button, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Pet } from '../services/petService'

interface PetCardProps {
  pet: Pet
}

/**
 * PetCard Component
 * 
 * MUI Card displaying individual pet information. Shows pet image, name, type badge,
 * and summary. Handles missing optional fields gracefully. Clickable to navigate to detail view.
 */
export default function PetCard({ pet }: PetCardProps) {
  const navigate = useNavigate()

  const handleViewDetails = () => {
    navigate(`/pets/${pet.id}`)
  }

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.3s ease',
        '&:hover': {
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
          transform: 'translateY(-2px)',
        },
        cursor: 'pointer',
      }}
    >
      {/* Pet Image */}
      <CardMedia
        component="img"
        height="240"
        image={pet.image_url || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={pet.name}
        sx={{ objectFit: 'cover' }}
      />

      {/* Pet Details */}
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            {pet.name}
          </Typography>
          <Chip
            label={pet.type || 'Unknown'}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ ml: 1 }}
          />
        </Box>

        {pet.summary && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {pet.summary}
          </Typography>
        )}
      </CardContent>

      {/* Card Actions */}
      <CardActions sx={{ pt: 0 }}>
        <Button size="small" color="primary" onClick={handleViewDetails}>
          View Details →
        </Button>
      </CardActions>
    </Card>
  )
}
