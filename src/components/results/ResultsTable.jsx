import React from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Typography, Box, Chip, Avatar, Stack 
} from '@mui/material';
import { UserCheck, MapPin, Landmark, TrendingUp } from 'lucide-react';

const ResultsTable = ({ candidates }) => {
  return (
    <Box sx={{ mt: 6, mb: 8 }}>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <TrendingUp size={28} color="#1e1b4b" />
        <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e1b4b' }}>
          Análisis Geográfico de Resultados
        </Typography>
      </Stack>

      <TableContainer 
        component={Paper} 
        sx={{ 
          borderRadius: '24px', 
          overflow: 'hidden', 
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
          border: '1px solid #e2e8f0'
        }}
      >
        <Table sx={{ minWidth: 800 }}>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 850, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase' }}>Candidato</TableCell>
              <TableCell align="center" sx={{ fontWeight: 850, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase' }}>Votación Total</TableCell>
              <TableCell align="center" sx={{ fontWeight: 850, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase' }}>Votos Staff</TableCell>
              <TableCell align="center" sx={{ fontWeight: 850, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase' }}>Bastión Principal</TableCell>
              <TableCell align="center" sx={{ fontWeight: 850, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase' }}>Zona de Fuerza</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {candidates.map((row) => {
              // Obtenemos la zona específica con más votos del array locationStats
              const topZona = row.locationStats && row.locationStats.length > 0 
                ? row.locationStats[0].zona_nombre 
                : 'N/A';

              return (
                <TableRow 
                  key={row.id} 
                  sx={{ '&:hover': { bgcolor: '#f1f5f9' }, transition: '0.2s' }}
                >
                  {/* NOMBRE COMPLETO */}
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar 
                        src={row.photo_url} 
                        sx={{ width: 40, height: 40, border: '2px solid #e2e8f0' }}
                      />
                      <Box>
                        <Typography sx={{ fontWeight: 800, color: '#0f172a', fontSize: '0.95rem' }}>
                          {row.name} {row.last_name || ''}
                        </Typography>
                        <Typography sx={{ color: '#38bdf8', fontSize: '0.7rem', fontWeight: 700 }}>
                          {row.party}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  {/* VOTOS TOTALES */}
                  <TableCell align="center">
                    <Typography sx={{ fontWeight: 900, color: '#1e1b4b', fontSize: '1.1rem' }}>
                      {row.votes?.toLocaleString()}
                    </Typography>
                  </TableCell>

                  {/* STAFF */}
                  <TableCell align="center">
                    <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                      <UserCheck size={14} color="#0284c7" />
                      <Typography sx={{ fontWeight: 700, color: '#0369a1' }}>{row.registered}</Typography>
                    </Stack>
                  </TableCell>

                  {/* BASTIÓN (CENTRO POBLADO) */}
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                      <Landmark size={14} color="#3b82f6" />
                      <Typography sx={{ fontWeight: 800, color: '#1e3a8a', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                        {row.topLocation}
                      </Typography>
                    </Stack>
                  </TableCell>

                  {/* ZONA ESPECÍFICA */}
                  <TableCell align="center">
                    <Chip 
                      icon={<MapPin size={12} />}
                      label={topZona}
                      size="small"
                      sx={{ 
                        fontWeight: 700, 
                        bgcolor: '#f0fdf4', 
                        color: '#16a34a', 
                        borderRadius: '8px',
                        textTransform: 'capitalize'
                      }} 
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ResultsTable;