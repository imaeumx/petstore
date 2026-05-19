import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Container, Box } from '@mui/material'
import Header from './components/Header'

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
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'transparent' }}>
        <Header />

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
