import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Container, Box, Typography } from '@mui/material'
import PetsIcon from '@mui/icons-material/Pets'

import PetBrowse from './pages/PetBrowse'
import PetDetail from './pages/PetDetail'

/**
 * Main App Component
 * 
 * Sets up React Router with routes for:
 * - / : Pet Browsing page
 * - /pets/:id : Pet Detail page
 */
function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f5f7fb' }}>
        <Box
          component="header"
          sx={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #dbe3ef',
            boxShadow: '0 1px 0 rgba(15, 23, 42, 0.02)',
          }}
        >
          <Container
            maxWidth="lg"
            sx={{
              py: { xs: 2, md: 2.25 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 1.5,
                  color: '#ffffff',
                  backgroundColor: '#2563eb',
                }}
              >
                <PetsIcon />
              </Box>
              <Box>
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    color: '#111827',
                    fontSize: { xs: '1.75rem', md: '2.15rem' },
                    fontWeight: 900,
                    lineHeight: 1,
                    letterSpacing: 0,
                  }}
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

        <Container component="main" maxWidth="lg" sx={{ flex: 1, py: { xs: 2.5, md: 4 } }}>
          <Routes>
            <Route path="/" element={<PetBrowse />} />
            <Route path="/pets/:id" element={<PetDetail />} />
          </Routes>
        </Container>
      </Box>
    </Router>
  )
}

export default App
