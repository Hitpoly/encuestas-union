import React from 'react';
import { Typography, Box, Chip, Container, Stack } from '@mui/material';
import { Users, MapPin } from 'lucide-react';

const ResultsBanner = ({ totalVotes }) => {
  return (
    <Container maxWidth="lg" sx={{ pt: 4, mb: 6 }}>
      <Box 
        sx={{ 
          p: { xs: 4, md: 6 }, 
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', 
          color: '#fff', 
          borderRadius: '32px', 
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' 
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, letterSpacing: '-1px' }}>
          Conteo <Box component="span" sx={{ color: '#38bdf8' }}>Oficial</Box>
        </Typography>
        
        <Typography sx={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '700px', mb: 4 }}>
          Resultados consolidados que combinan registros de campo y participación ciudadana abierta.
        </Typography>

        <Stack direction="row" spacing={2} flexWrap="wrap" gap={2}>
          <Chip 
            icon={<Users size={18} color="#38bdf8" />}
            label={`Votos Totales: ${totalVotes.toLocaleString()}`} 
            sx={{ 
              bgcolor: 'rgba(255,255,255,0.1)', 
              color: '#fff', 
              fontWeight: 700, 
              p: 1,
              backdropFilter: 'blur(4px)'
            }} 
          />
          <Chip 
            icon={<MapPin size={18} color="#22c55e" />}
            label="Ubicaciones Activas" 
            sx={{ 
              bgcolor: 'rgba(34,197,94,0.1)', 
              color: '#22c55e', 
              fontWeight: 700,
              backdropFilter: 'blur(4px)'
            }} 
          />
        </Stack>
      </Box>
    </Container>
  );
};

export default ResultsBanner;