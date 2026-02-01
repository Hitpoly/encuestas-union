import React, { useState } from 'react';
import { 
  Box, Paper, Typography, LinearProgress, Avatar, 
  Stack, Divider, Modal, Backdrop, Fade, Button, IconButton
} from '@mui/material';
import { 
  MapPin, Users, Globe, UserCheck, BarChart3, X 
} from 'lucide-react';

const ResultCard = ({ candidate, totalVotes }) => {
  const [open, setOpen] = useState(false);

  // Cálculos de porcentajes basados en los votos totales
  const percentage = totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(1) : 0;
  
  // Cálculo de votos "Públicos" (Invitados)
  const organicPercentage = candidate.votes > 0 
    ? ((candidate.guests / candidate.votes) * 100).toFixed(1) 
    : 0;

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: '95%', sm: 500 },
    bgcolor: '#fff',
    borderRadius: '28px',
    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
    p: 4,
    outline: 'none',
    maxHeight: '90vh',
    overflowY: 'auto'
  };

  return (
    <>
      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          borderRadius: '24px', 
          border: '1px solid #e2e8f0', 
          bgcolor: '#fff',
          transition: 'all 0.3s ease',
          '&:hover': { 
            transform: 'translateY(-5px)', 
            boxShadow: '0 12px 20px -5px rgba(0,0,0,0.05)' 
          }
        }}
      >
        {/* CABECERA: Perfil y Porcentaje Total */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar 
              src={candidate.photo_url} 
              sx={{ 
                width: 65, 
                height: 65, 
                border: '3px solid #f1f5f9', 
                bgcolor: '#1e1b4b',
                fontSize: '1.5rem',
                fontWeight: 900
              }}
            >
              {candidate.name ? candidate.name[0] : '?'}
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', lineHeight: 1.2 }}>
                {candidate.name}
              </Typography>
              <Typography sx={{ color: '#38bdf8', fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase', mt: 0.5 }}>
                {candidate.party}
              </Typography>
            </Box>
          </Stack>
          <Typography sx={{ fontWeight: 950, color: '#1e1b4b', fontSize: '1.8rem' }}>
            {percentage}%
          </Typography>
        </Box>

        {/* BASTIÓN: Centro Poblado Fuerte (Clickable para abrir Modal) */}
        <Stack 
          direction="row" 
          alignItems="center" 
          justifyContent="space-between"
          onClick={() => setOpen(true)}
          sx={{ 
            mb: 2, 
            p: 1.5, 
            borderRadius: '16px', 
            cursor: 'pointer', 
            bgcolor: '#f8fafc',
            border: '1px solid #f1f5f9', 
            transition: '0.2s',
            '&:hover': { 
              bgcolor: '#eff6ff', 
              borderColor: '#38bdf8' 
            }
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <MapPin size={16} color="#38bdf8" />
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>
              Zona Fuerte: <span style={{ color: '#0f172a' }}>{candidate.topLocation || 'Ver detalle'}</span>
            </Typography>
          </Stack>
          <BarChart3 size={18} color="#38bdf8" />
        </Stack>

        {/* BARRA DE PROGRESO DE FUERZA ELECTORAL */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography sx={{ fontWeight: 800, color: '#94a3b8', fontSize: '0.65rem' }}>FUERZA ELECTORAL</Typography>
            <Typography sx={{ fontWeight: 900, color: '#1e1b4b', fontSize: '0.7rem' }}>
              {candidate.votes?.toLocaleString()} VOTOS
            </Typography>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={Number(percentage)} 
            sx={{ 
              height: 12, 
              borderRadius: 6, 
              bgcolor: '#f1f5f9', 
              '& .MuiLinearProgress-bar': { 
                background: 'linear-gradient(90deg, #1e1b4b 0%, #38bdf8 100%)' 
              }
            }} 
          />
        </Box>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        {/* MÉTRICAS INFERIORES: Staff, Público y Score */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1.5 }}>
          {/* STAFF: Votos registrados por el equipo */}
          <Box sx={{ p: 1.5, bgcolor: '#f0f9ff', borderRadius: '16px', textAlign: 'center' }}>
            <UserCheck size={16} color="#0284c7" style={{ marginBottom: 4 }} />
            <Typography sx={{ fontWeight: 900, color: '#0369a1' }}>{candidate.registered}</Typography>
            <Typography sx={{ color: '#0369a1', fontSize: '0.55rem', fontWeight: 800 }}>STAFF</Typography>
          </Box>
          
          {/* PÚBLICO: Porcentaje de votos invitados/orgánicos */}
          <Box sx={{ p: 1.5, bgcolor: '#f0fdf4', borderRadius: '16px', textAlign: 'center' }}>
            <Globe size={16} color="#16a34a" style={{ marginBottom: 4 }} />
            <Typography sx={{ fontWeight: 900, color: '#15803d' }}>{organicPercentage}%</Typography>
            <Typography sx={{ color: '#15803d', fontSize: '0.55rem', fontWeight: 800 }}>PÚBLICO</Typography>
          </Box>

          {/* SCORE: Puntuación basada en rendimiento */}
          <Box sx={{ p: 1.5, bgcolor: '#fffbeb', borderRadius: '16px', textAlign: 'center' }}>
            <Users size={16} color="#d97706" style={{ marginBottom: 4 }} />
            <Typography sx={{ fontWeight: 900, color: '#b45309' }}>{candidate.rating}</Typography>
            <Typography sx={{ color: '#b45309', fontSize: '0.55rem', fontWeight: 800 }}>SCORE</Typography>
          </Box>
        </Box>
      </Paper>

      {/* MODAL: DESGLOSE DETALLADO POR ZONAS */}
      <Modal 
        open={open} 
        onClose={() => setOpen(false)} 
        closeAfterTransition 
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 500 } }}
      >
        <Fade in={open}>
          <Box sx={modalStyle}>
            {/* Header del Modal */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 900, color: '#1e1b4b' }}>Análisis por Zona</Typography>
                <Typography sx={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>
                  Votación por sector geográfico
                </Typography>
              </Box>
              <IconButton onClick={() => setOpen(false)} sx={{ bgcolor: '#f1f5f9' }}>
                <X size={20} />
              </IconButton>
            </Box>

            {/* Lista de Zonas */}
            <Stack spacing={3}>
              {candidate.locationStats && candidate.locationStats.length > 0 ? (
                candidate.locationStats.map((loc, idx) => (
                  <Box key={idx}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Box>
                        {/* Nombre de la zona específica */}
                        <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', textTransform: 'capitalize' }}>
                          {loc.zona_nombre}
                        </Typography>
                        {/* Centro poblado y tipo de zona */}
                        <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 600 }}>
                          {loc.centro_poblado} ({loc.tipo_zona || 'Sector'})
                        </Typography>
                      </Box>
                      <Typography sx={{ fontWeight: 900, color: '#38bdf8' }}>
                        {loc.percentage}%
                      </Typography>
                    </Box>
                    
                    <LinearProgress 
                      variant="determinate" 
                      value={Number(loc.percentage)} 
                      sx={{ 
                        height: 8, 
                        borderRadius: 4, 
                        bgcolor: '#f1f5f9', 
                        '& .MuiLinearProgress-bar': { 
                          bgcolor: idx === 0 ? '#38bdf8' : '#cbd5e1' 
                        }
                      }} 
                    />
                    
                    <Typography sx={{ textAlign: 'right', fontSize: '0.65rem', color: '#94a3b8', mt: 0.5, fontWeight: 700 }}>
                      {loc.votes} votos obtenidos
                    </Typography>
                  </Box>
                ))
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>
                    No hay datos de zonas disponibles.
                  </Typography>
                </Box>
              )}
            </Stack>

            {/* Botón de Cierre */}
            <Button 
              fullWidth 
              variant="contained"
              onClick={() => setOpen(false)} 
              sx={{ 
                mt: 4, 
                py: 1.5, 
                borderRadius: '12px', 
                bgcolor: '#1e1b4b', 
                color: '#fff', 
                fontWeight: 800, 
                textTransform: 'none',
                boxShadow: 'none',
                '&:hover': { 
                  bgcolor: '#2e2a6e',
                  boxShadow: '0 4px 12px rgba(30, 27, 75, 0.2)'
                }
              }}
            >
              Cerrar Análisis
            </Button>
          </Box>
        </Fade>
      </Modal>
    </>
  );
};

export default ResultCard;