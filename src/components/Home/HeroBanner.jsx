import React from 'react';
import { Box, Typography, Stack, Chip } from '@mui/material';
import { Users, BarChart3, MapPin } from 'lucide-react';

const HeroBanner = ({ totalVotes = 3882, participation = 'Activa' }) => {
  return (
    <Box
      sx={{
        borderRadius: '28px',
        overflow: 'hidden',
        mb: 4,
        boxShadow:
          '0 30px 60px -20px rgba(15,23,42,0.6), inset 0 1px 0 rgba(255,255,255,0.15)',
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.1))',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* CONTENIDO */}
      <Box
        sx={{
          px: { xs: 3, md: 8 },
          pt: { xs: 5, md: 8 },
          pb: { xs: 6, md: 7 },
          background:
            'linear-gradient(135deg, #0b1025 0%, #1e1b4b 45%, #312e81 100%)',
          color: '#fff',
        }}
      >
        {/* TÍTULO */}
        <Typography
          sx={{
            fontWeight: 900,
            fontSize: { xs: '2.4rem', md: '4.6rem' },
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
            mb: 2,
          }}
        >
          La Unión Decide{' '}
          <Box component="span" sx={{ color: '#38bdf8' }}>
            2026
          </Box>
        </Typography>

        {/* DESCRIPCIÓN */}
        <Typography
          sx={{
            maxWidth: 720,
            mb: 4,
            fontSize: { xs: '0.95rem', md: '1.2rem' },
            color: 'rgba(255,255,255,0.75)',
            fontWeight: 400,
          }}
        >
          Visualiza en tiempo real la intención de voto y conoce a los
          candidatos inscritos para liderar el futuro del distrito.
        </Typography>

        {/* CHIPS */}
        <Stack
          direction="row"
          spacing={2}
          flexWrap="wrap"
          useFlexGap
        >
          <Chip
            icon={<Users size={18} color="#38bdf8" />}
            label={`Votos: ${totalVotes}`}
            sx={{
              px: 1.5,
              height: 42,
              fontWeight: 800,
              fontSize: '0.95rem',
              color: '#fff',
              borderRadius: '14px',
              bgcolor: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          />

          <Chip
            icon={<MapPin size={18} color="#22c55e" />}
            label={`Estado: ${participation}`}
            sx={{
              px: 1.5,
              height: 42,
              fontWeight: 800,
              fontSize: '0.95rem',
              color: '#22c55e',
              borderRadius: '14px',
              bgcolor: 'rgba(34,197,94,0.12)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(34,197,94,0.35)',
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default HeroBanner;
