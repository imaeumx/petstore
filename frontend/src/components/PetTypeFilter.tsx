import React from 'react'
import { Alert, Box, Button, Paper, Typography } from '@mui/material'

interface PetTypeFilterProps {
  selectedType?: string | null
  onTypeChange: (type: string | null) => void
  error?: string | null
}

export default function PetTypeFilter({ selectedType, onTypeChange, error }: PetTypeFilterProps) {
  const petTypes = [
    { label: 'All', value: null },
    { label: 'Dogs', value: 'dogs' },
    { label: 'Cats', value: 'cats' },
    { label: 'Birds', value: 'birds' },
    { label: 'Reptiles', value: 'reptiles' },
    { label: 'Fishes', value: 'fishes' },
  ]

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          mb: 3,
          p: { xs: 2, md: 3 },
          border: '3px solid rgba(255, 119, 169, 0.75)',
          borderRadius: 4,
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 235, 243, 0.95) 100%)',
          boxShadow: '0 14px 36px rgba(203, 71, 130, 0.14)',
        }}
      >
        <Box
          sx={{
            mb: 2.25,
            display: 'flex',
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <Box>
            <Typography
              variant="h5"
              component="h2"
              sx={{
                color: 'var(--accent-dark)',
                fontWeight: 900,
                letterSpacing: 0,
              }}
            >
              Pet Catalog
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--muted)', mt: 0.5, fontWeight: 600 }}>
              Select a category to filter the list.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 1,
            flexWrap: 'wrap',
            p: 0.75,
            borderRadius: 3,
            backgroundColor: 'rgba(255,255,255,0.45)',
            border: '1px solid rgba(255, 119, 169, 0.18)',
          }}
        >
          {petTypes.map((type) => {
            const active = selectedType === type.value

            return (
              <Button
                key={type.label}
                disableRipple
                disableElevation
                disableFocusRipple
                variant={active ? 'contained' : 'outlined'}
                onClick={() => onTypeChange(type.value)}
                sx={{
                  minWidth: { xs: 'calc(50% - 4px)', sm: 96 },
                  height: 44,
                  px: 3,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontWeight: 700,
                  color: active ? '#fff' : 'var(--text)',
                  borderColor: active ? 'transparent' : 'transparent',
                  background: active
                    ? 'linear-gradient(90deg, var(--accent) 0%, #ffb3d1 100%)'
                    : 'rgba(255,255,255,0.6)',
                  boxShadow: active ? '0 8px 22px var(--card-shadow)' : 'none',
                  '&:hover': {
                    transform: active ? 'translateY(-2px)' : 'translateY(-1px)',
                    boxShadow: active ? '0 10px 30px var(--card-shadow)' : '0 6px 18px var(--card-shadow)',
                  },
                }}
              >
                {type.label}
              </Button>
            )
          })}
        </Box>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
    </>
  )
}
