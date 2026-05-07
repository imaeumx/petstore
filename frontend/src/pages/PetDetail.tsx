import React, { useEffect, useState } from 'react'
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

  useEffect(() => {
    fetchPetDetails()
  }, [id])

  const fetchPetDetails = async () => {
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
  }

  const handleBack = () => {
    navigate('/')
  }

  if (loading) {
    return (
      <Container maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <CircularProgress />
        </Box>
      </Container>
    )
  }

  if (error || !pet) {
    return (
      <Container maxWidth="md">
        <Box sx={{ mt: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mb: 2 }}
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
    <Container maxWidth="md">
      <Box sx={{ py: 2 }}>
        {/* Back Button */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ mb: 3 }}
        >
          Back to Catalog
        </Button>

        {/* Pet Card */}
        <Card>
          {/* Pet Image */}
          {pet.image_url && (
            <CardMedia
              component="img"
              image={pet.image_url}
              alt={pet.name}
              sx={{ height: 400, objectFit: 'cover' }}
            />
          )}

          <CardContent>
            {/* Pet Name and Type Badge */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Typography variant="h3" component="h1" sx={{ flex: 1 }}>
                {pet.name}
              </Typography>
              <Chip
                label={pet.type}
                color="primary"
                size="medium"
                sx={{ fontSize: '1rem', py: 3 }}
              />
            </Box>

            {/* Summary */}
            {pet.summary && (
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mb: 3, fontStyle: 'italic' }}
              >
                {pet.summary}
              </Typography>
            )}

            {/* Description */}
            {pet.description && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                  About
                </Typography>
                <Typography variant="body1" paragraph>
                  {pet.description}
                </Typography>
              </Box>
            )}

            {/* Metadata */}
            {pet.created_at && (
              <Box sx={{ mt: 4, pt: 2, borderTop: '1px solid #eee' }}>
                <Typography variant="caption" color="text.secondary">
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
