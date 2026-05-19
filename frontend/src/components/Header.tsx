import React from 'react'
import { Box, Container, Typography } from '@mui/material'

import logo from '../public/petstore-logo.png'

export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        backgroundColor: 'transparent',
        borderBottom: 'none',
        boxShadow: 'none',
        py: { xs: 1, md: 1 },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ py: { xs: 2, md: 2.25 }, display: 'flex', alignItems: 'center', gap: 2 }}
      >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-light) 100%)',
              boxShadow: '0 6px 18px var(--card-shadow)',
              overflow: 'hidden',
            }}
          >
            <Box component="img" src={logo} alt="PetStore" sx={{ width: 40, height: 40, objectFit: 'cover' }} />
          </Box>
          <Box>
            <Typography
              variant="h3"
              component="h1"
              sx={{ color: 'var(--text)', fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 900 }}
            >
              PetStore
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, fontWeight: 600 }}>
              Animal adoption catalog
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
