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
        border: '1px solid rgba(15, 23, 42, 0.04)',
        borderRadius: 2,
        backgroundColor: 'var(--surface)',
        boxShadow: '0 12px 26px var(--card-shadow)',
        overflow: 'hidden',
        transition: 'box-shadow 0.18s ease, border-color 0.18s ease',
        '&:hover': {
          borderColor: 'rgba(15, 23, 42, 0.06)',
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
            color: '#7a2b3e',
            backgroundColor: 'rgba(255, 215, 230, 0.95)',
            border: '1px solid rgba(255, 119, 169, 0.15)',
            fontWeight: 800,
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2.5, pb: 1.5 }}>
        <Typography variant="h6" component="div" sx={{ color: 'var(--text)', fontWeight: 900, lineHeight: 1.2 }}>
          {pet.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'var(--accent-dark)', mt: 0.65, fontWeight: 800 }}>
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
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            background: 'linear-gradient(90deg, var(--accent) 0%, #ffb3d1 100%)',
            fontWeight: 800,
            textTransform: 'none',
            px: 1.75,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 10px 30px var(--card-shadow)',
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
