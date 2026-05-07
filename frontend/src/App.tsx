import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Container, AppBar, Toolbar, Typography, Box } from '@mui/material'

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
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar position="sticky" sx={{ backgroundColor: '#1976d2' }}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Pet Store
            </Typography>
          </Toolbar>
        </AppBar>

        <Container component="main" sx={{ flex: 1, py: 4 }}>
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
