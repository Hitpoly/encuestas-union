import React from 'react';
import { Typography, Card, CardContent, Box, Rating, Avatar } from '@mui/material';

const CandidateCard = ({ name, party, photo_url, votes, stars }) => {
  return (
    <Box sx={{ 
      width: { xs: 'calc(50% - 6px)', md: 'calc(25% - 24px)' }, 
      display: 'flex' 
    }}>
      <Card elevation={0} sx={{ 
        borderRadius: 4, 
        border: '1px solid #f1f5f9',
        bgcolor: '#f8fafc',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': { 
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 20px -10px rgba(0,0,0,0.1)' 
        }
      }}>
        {/* CONTENEDOR DE IMAGEN CUADRADA */}
        <Box sx={{ p: 1.5 }}>
          <Box sx={{ 
            width: '100%', 
            aspectRatio: '1/1', // Esto fuerza a que sea un cuadrado perfecto
            borderRadius: 3,
            overflow: 'hidden',
            bgcolor: '#e2e8f0'
          }}>
            <Avatar 
              src={photo_url} 
              variant="square"
              sx={{ 
                width: '100%', 
                height: '100%',
                objectFit: 'cover', // Asegura que la foto llene el cuadrado sin deformarse
                transition: 'transform 0.5s ease',
                '&:hover': { transform: 'scale(1.05)' }
              }}
            />
          </Box>
        </Box>
        
        {/* INFORMACIÓN ABAJO */}
        <CardContent sx={{ 
          pt: 0.5, 
          pb: 2, 
          px: 2, 
          textAlign: 'center', 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column' 
        }}>
          <Typography sx={{ 
            fontWeight: 900, 
            color: '#0f172a', 
            fontSize: { xs: '0.85rem', md: '1rem' }, 
            mb: 0.5, 
            lineHeight: 1.2,
            minHeight: '2.4em', // Reserva espacio para 2 líneas si el nombre es largo
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {name}
          </Typography>
          
          <Rating 
            value={stars} 
            readOnly 
            size="small" 
            precision={0.5} 
            sx={{ color: '#fbbf24', mb: 1.5, mx: 'auto' }} 
          />

          {/* ESTADÍSTICAS AL FINAL */}
          <Box sx={{ 
            mt: 'auto',
            pt: 1.5,
            borderTop: '1px solid #e2e8f0',
          }}>
            <Typography sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#1e293b', letterSpacing: '0.5px' }}>
              {votes?.toLocaleString() || 0} VOTOS
            </Typography>
            <Typography variant="caption" sx={{ color: '#3b82f6', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.6rem', display: 'block' }}>
              {party || 'Independiente'}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CandidateCard;