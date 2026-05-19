import React from 'react'
import { Card, CardMedia, CardContent, CardActions, Typography, Chip, Button, Box } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import { Pet } from '../services/petService'
import { fallbackPetImage, formatPetType, getPetImage } from '../utils/petImages'

interface PetCardProps {
  pet: Pet
}

export default function PetCard({ pet }: PetCardProps) {
  const navigate = useNavigate()
  const petType = formatPetType(pet.type)

  const handleViewDetails = () => {
    navigate(`/pets/${pet.id}`)
  }

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid #dbe3ef',
        borderRadius: 2,
        backgroundColor: '#ffffff',
        boxShadow: '0 12px 26px rgba(15, 23, 42, 0.06)',
        overflow: 'hidden',
        transition: 'box-shadow 0.18s ease, border-color 0.18s ease',
        '&:hover': {
          borderColor: '#c7d2e3',
          boxShadow: '0 18px 36px rgba(15, 23, 42, 0.1)',
        },
        cursor: 'pointer',
      }}
    >
      <Box sx={{ position: 'relative', backgroundColor: '#e8eef7' }}>
        <CardMedia
          component="img"
          image={getPetImage(pet)}
          alt={pet.name}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = fallbackPetImage
          }}
          sx={{
            width: '100%',
            aspectRatio: '4 / 3',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <Chip
          label="Available"
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            color: '#065f46',
            backgroundColor: '#ecfdf5',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            fontWeight: 800,
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2.5, pb: 1.5 }}>
        <Typography variant="h6" component="div" sx={{ color: '#111827', fontWeight: 900, lineHeight: 1.2 }}>
          {pet.name}
        </Typography>
        <Typography variant="body2" sx={{ color: '#2563eb', mt: 0.65, fontWeight: 800 }}>
          {petType}
        </Typography>

        {pet.summary && (
          <Typography variant="body2" sx={{ color: '#475569', mt: 1.5, lineHeight: 1.6 }}>
            {pet.summary}
          </Typography>
        )}
      </CardContent>

      <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
        <Button
          fullWidth
          disableRipple
          endIcon={<ArrowForwardIcon fontSize="small" />}
          onClick={handleViewDetails}
          sx={{
            height: 42,
            justifyContent: 'space-between',
            color: '#111827',
            border: '1px solid #e2e8f0',
            borderRadius: 1.25,
            backgroundColor: '#f8fafc',
            fontWeight: 800,
            textTransform: 'none',
            px: 1.75,
            '&:hover': {
              color: '#2563eb',
              borderColor: '#cbd5e1',
              backgroundColor: '#ffffff',
            },
            '&:active': {
              transform: 'none',
            },
          }}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  )
}
