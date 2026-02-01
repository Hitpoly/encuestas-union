import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, TextField, FormControl, Button, Paper, 
  Stack, LinearProgress, Avatar, Alert, Card, CircularProgress, 
  InputLabel, Select, MenuItem, RadioGroup, FormControlLabel, Radio
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, User, Vote as VoteIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Survey = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialFetch, setInitialFetch] = useState(true);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [candidates, setCandidates] = useState([]);
  const [locations, setLocations] = useState([]);
  const [coords, setCoords] = useState({ lat: null, lng: null });

  const [voterData, setVoterData] = useState({
    firstName: '',
    lastName: '',
    locationId: '',
    candidateId: '',
  });

  // Carga de datos según nombres de columnas en tu SQL
  useEffect(() => {
    const fetchData = async () => {
      try {
        setInitialFetch(true);
        const [candRes, locRes] = await Promise.all([
          supabase.from('candidates').select('*').order('name'),
          supabase.from('locations').select('*').order('centro_poblado')
        ]);

        if (candRes.error) throw candRes.error;
        if (locRes.error) throw locRes.error;

        setCandidates(candRes.data || []);
        setLocations(locRes.data || []);
      } catch (e) {
        console.error(e);
        setErrorMsg("Error al sincronizar con la base de datos.");
      } finally {
        setInitialFetch(false);
      }
    };
    fetchData();

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (p) => setCoords({ lat: p.coords.latitude, lng: p.coords.longitude }),
        null, { enableHighAccuracy: true }
      );
    }
  }, []);

  const handleSubmit = async () => {
  setLoading(true);
  setErrorMsg('');

  try {
    const sessionStr = localStorage.getItem('user');
    const userSession = sessionStr ? JSON.parse(sessionStr) : null;
    
    // Normalizamos el nombre: quitar espacios extra y pasar a mayúsculas para evitar saltarse la validación
    const fullName = `${voterData.firstName} ${voterData.lastName}`.trim().toUpperCase();

    if (!voterData.firstName || !voterData.lastName) {
      throw new Error("Por favor, ingresa nombre y apellido completos.");
    }

    // --- 1. VALIDACIÓN CRUZADA (Check en ambas tablas) ---
    
    // Buscamos en la tabla de oficiales
    const { data: officialExists } = await supabase
      .from('responses')
      .select('nombre_votante')
      .ilike('nombre_votante', fullName) // ilike es para que no importe mayúsculas/minúsculas
      .maybeSingle();

    // Buscamos en la tabla de invitados
    const { data: guestExists } = await supabase
      .from('responses_guests')
      .select('nombre_votante')
      .ilike('nombre_votante', fullName)
      .maybeSingle();

    if (officialExists || guestExists) {
      throw new Error(`El ciudadano "${fullName}" ya ha registrado un voto en el sistema.`);
    }

    // --- 2. PREPARAR EL VOTO ---
    const payload = {
      nombre_votante: fullName, // Guardamos en mayúsculas para consistencia
      candidate_id: voterData.candidateId,
      location_id: voterData.locationId,
      latitude: coords.lat,
      longitude: coords.lng
    };

    let result;

    if (userSession?.id) {
      // Si hay sesión, el voto entra como oficial (registrado por staff)
      result = await supabase.from('responses').insert([
        { ...payload, registrador_id: userSession.id }
      ]);
    } else {
      // Si no hay sesión, entra como invitado
      result = await supabase.from('responses_guests').insert([payload]);
    }

    if (result.error) throw result.error;

    // Éxito
    setSuccess(true);
    setTimeout(() => navigate('/'), 2500);

  } catch (err) {
    console.error("Error de validación:", err);
    setErrorMsg(err.message || "Error al procesar el voto.");
  } finally {
    setLoading(false);
  }
};

  if (initialFetch) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 2 }}>
        <CircularProgress sx={{ color: '#1e1b4b' }} />
        <Typography color="textSecondary">Cargando sistema electoral...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f1f5f9', pb: 6 }}>
      {/* Header */}
      <Box sx={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', color: '#fff', pt: 6, pb: 10, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Registro de <Box component="span" sx={{ color: '#38bdf8' }}>Voto</Box></Typography>
          <Typography sx={{ opacity: 0.7 }}>La Unión - Sistema de Participación</Typography>
        </Container>
      </Box>

      <Container maxWidth="sm" sx={{ mt: -6 }}>
        <Paper sx={{ p: 2, borderRadius: 4, mb: 3 }}>
          <LinearProgress variant="determinate" value={step === 1 ? 50 : 100} sx={{ height: 10, borderRadius: 5 }} />
        </Paper>

        {errorMsg && <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>{errorMsg}</Alert>}

        {success ? (
          <Card sx={{ p: 6, textAlign: 'center', borderRadius: 6 }}>
            <Avatar sx={{ bgcolor: '#dcfce7', width: 80, height: 80, mx: 'auto', mb: 2 }}>
              <CheckCircle2 size={50} color="#16a34a" />
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>¡Voto Registrado!</Typography>
            <Typography color="textSecondary">Muchas gracias por participar.</Typography>
          </Card>
        ) : (
          <Card sx={{ p: 4, borderRadius: 6, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
            {step === 1 ? (
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <User size={20} /> Datos del Ciudadano
                </Typography>
                <TextField fullWidth label="Nombres" variant="outlined" value={voterData.firstName} onChange={e => setVoterData({...voterData, firstName: e.target.value})} />
                <TextField fullWidth label="Apellidos" variant="outlined" value={voterData.lastName} onChange={e => setVoterData({...voterData, lastName: e.target.value})} />
                
                <FormControl fullWidth>
                  <InputLabel>Lugar de Votación</InputLabel>
                  <Select
                    label="Lugar de Votación"
                    value={voterData.locationId}
                    onChange={e => setVoterData({...voterData, locationId: e.target.value})}
                  >
                    {locations.map(l => (
                      <MenuItem key={l.id} value={l.id}>{l.centro_poblado} ({l.zona_nombre})</MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Button 
                  fullWidth variant="contained" 
                  disabled={!voterData.firstName || !voterData.locationId}
                  onClick={() => setStep(2)}
                  sx={{ py: 2, borderRadius: 3, bgcolor: '#1e1b4b', fontWeight: 800 }}
                >
                  Siguiente
                </Button>
              </Stack>
            ) : (
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <VoteIcon size={20} /> Selección de Candidato
                </Typography>

                <RadioGroup value={voterData.candidateId} onChange={e => setVoterData({...voterData, candidateId: e.target.value})}>
                  {candidates.map(c => (
                    <Paper 
                      key={c.id} 
                      elevation={0}
                      onClick={() => setVoterData({...voterData, candidateId: c.id})}
                      sx={{ 
                        mb: 2, p: 2, cursor: 'pointer', borderRadius: 4, border: '2px solid',
                        borderColor: voterData.candidateId === c.id ? '#38bdf8' : '#f1f5f9',
                        bgcolor: voterData.candidateId === c.id ? '#f0f9ff' : '#fff'
                      }}
                    >
                      <FormControlLabel 
                        value={c.id} 
                        control={<Radio />} 
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar src={c.photo_url} variant="rounded" sx={{ width: 50, height: 50 }} />
                            <Box>
                              <Typography sx={{ fontWeight: 700 }}>{c.name}</Typography>
                              <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>{c.party}</Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </Paper>
                  ))}
                </RadioGroup>

                <Stack spacing={2}>
                  <Button 
                    fullWidth variant="contained" 
                    disabled={loading || !voterData.candidateId}
                    onClick={handleSubmit}
                    sx={{ py: 2, borderRadius: 3, bgcolor: '#1e1b4b', fontWeight: 800 }}
                  >
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Confirmar Voto'}
                  </Button>
                  <Button onClick={() => setStep(1)} color="inherit" startIcon={<ChevronLeft />}>
                    Corregir datos
                  </Button>
                </Stack>
              </Stack>
            )}
          </Card>
        )}
      </Container>
    </Box>
  );
};

export default Survey;