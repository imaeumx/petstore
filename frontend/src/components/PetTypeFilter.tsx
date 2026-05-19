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
          border: '1px solid #dbe3ef',
          borderRadius: 2,
          background: '#ffffff',
          boxShadow: '0 10px 28px rgba(15, 23, 42, 0.04)',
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
                color: '#111827',
                fontWeight: 900,
                letterSpacing: 0,
              }}
            >
              Pet Catalog
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, fontWeight: 600 }}>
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
            border: '1px solid #e2e8f0',
            borderRadius: 1.5,
            backgroundColor: '#f8fafc',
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
                variant="outlined"
                onClick={() => onTypeChange(type.value)}
                sx={{
                  minWidth: { xs: 'calc(50% - 4px)', sm: 92 },
                  height: 42,
                  px: 2.5,
                  borderRadius: 1.25,
                  textTransform: 'none',
                  fontWeight: 700,
                  color: active ? '#ffffff' : '#334155',
                  borderColor: active ? '#2563eb' : 'transparent',
                  backgroundColor: active ? '#2563eb' : 'transparent',
                  boxShadow: 'none',
                  '&:hover': {
                    borderColor: active ? '#2563eb' : 'transparent',
                    backgroundColor: active ? '#2563eb' : '#ffffff',
                    boxShadow: 'none',
                  },
                  '&:active': {
                    transform: 'none',
                    boxShadow: 'none',
                    backgroundColor: active ? '#2563eb' : 'transparent',
                  },
                  '&:focus': {
                    boxShadow: 'none',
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
