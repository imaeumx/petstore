import React, { useCallback, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Container,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { getPetById, PetDetail as PetDetailType } from '../services/petService'
import { fallbackPetImage, formatPetType, getPetImage } from '../utils/petImages'

/**
 * PetDetail Page Component
 * 
 * Displays full details for a single pet, including:
 * - Pet image/photo
 * - Name and type badge
 * - Summary (one-liner)
 * - Full description (if available)
 * - Back navigation to catalog
 * 
 * User Story 3: View Details
 */
export default function PetDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [pet, setPet] = useState<PetDetailType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPetDetails = useCallback(async () => {
    if (!id) {
      setError('Pet ID is required')
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const petId = parseInt(id, 10)
      const data = await getPetById(petId)
      setPet(data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load pet details'
      setError(errorMessage)
      setPet(null)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchPetDetails()
  }, [fetchPetDetails])

  const handleBack = () => {
    navigate('/')
  }

  if (loading) {
    return (
      <Container maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <CircularProgress sx={{ color: '#2563eb' }} />
        </Box>
      </Container>
    )
  }

  if (error || !pet) {
    return (
      <Container maxWidth="md">
        <Box sx={{ mt: 3 }}>
          <Button
            disableRipple
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{
              mb: 2,
              color: '#334155',
              fontWeight: 800,
              textTransform: 'none',
              '&:hover': { backgroundColor: 'transparent', color: '#2563eb' },
            }}
          >
            Back to Catalog
          </Button>
          <Alert severity="error">
            {error || 'Pet not found. Please try again.'}
          </Alert>
        </Box>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: { xs: 1, md: 2 } }}>
        <Button
          disableRipple
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{
            mb: 2.5,
            color: '#334155',
            fontWeight: 800,
            textTransform: 'none',
            '&:hover': { backgroundColor: 'transparent', color: '#2563eb' },
          }}
        >
          Back to Catalog
        </Button>

        <Card
          elevation={0}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            overflow: 'hidden',
            border: '1px solid #dbe3ef',
            borderRadius: 2,
            backgroundColor: '#ffffff',
            boxShadow: '0 14px 32px rgba(15, 23, 42, 0.08)',
          }}
        >
          <Box sx={{ backgroundColor: '#e8eef7' }}>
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
                height: '100%',
                minHeight: { xs: 280, md: 520 },
                objectFit: 'cover',
              }}
            />
          </Box>

          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 3 }}>
              <Box>
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    color: '#111827',
                    fontSize: { xs: '2rem', md: '2.75rem' },
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  {pet.name}
                </Typography>
                <Typography variant="body1" sx={{ color: '#2563eb', mt: 1, fontWeight: 800 }}>
                  {formatPetType(pet.type)}
                </Typography>
              </Box>

              <Chip
                label="Available"
                size="medium"
                sx={{
                  color: '#065f46',
                  backgroundColor: '#ecfdf5',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  fontWeight: 800,
                }}
              />
            </Box>

            {pet.summary && (
              <Typography
                variant="h6"
                sx={{
                  mb: 3,
                  color: '#475569',
                  lineHeight: 1.55,
                  fontWeight: 600,
                }}
              >
                {pet.summary}
              </Typography>
            )}

            {pet.description && (
              <Box sx={{ mb: 3, p: 2.5, borderRadius: 1.5, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <Typography variant="h6" sx={{ mb: 1, color: '#111827', fontWeight: 900 }}>
                  About
                </Typography>
                <Typography variant="body1" sx={{ color: '#475569', lineHeight: 1.7 }}>
                  {pet.description}
                </Typography>
              </Box>
            )}

            {pet.created_at && (
              <Box sx={{ mt: 4, pt: 2, borderTop: '1px solid #e2e8f0' }}>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>
                  Added {new Date(pet.created_at).toLocaleDateString()}
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </Container>
  )
}
