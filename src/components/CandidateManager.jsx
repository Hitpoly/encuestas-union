import React, { useState, useEffect } from 'react';
import { 
  Box, Container, Typography, TextField, Button, 
  Stack, Avatar, CircularProgress, Alert, IconButton, Card, Divider
} from '@mui/material';
import { Camera, User, Trash2, UserPlus, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const CandidateManager = () => {
  const [loading, setLoading] = useState({ upload: false, action: false });
  const [msg, setMsg] = useState({ text: '', type: 'success' });
  const [candidates, setCandidates] = useState([]);
  const [formData, setFormData] = useState({ name: '', party: '', photo_url: '' });

  const CLOUD_NAME = "dbk8vyqbj";
  const PRESET = "candidatos_preset";

  useEffect(() => { fetchCandidates(); }, []);

  const fetchCandidates = async () => {
    const { data } = await supabase.from('candidates').select('*').order('created_at', { ascending: false });
    if (data) setCandidates(data);
  };

  const showAlert = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: 'success' }), 4000);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(prev => ({ ...prev, upload: true }));
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", PRESET);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: "POST", body: data });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error?.message);
      setFormData(prev => ({ ...prev, photo_url: result.secure_url }));
      showAlert("Foto lista");
    } catch (err) { showAlert("Error al subir imagen", 'error'); }
    finally { setLoading(prev => ({ ...prev, upload: false })); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.photo_url) return showAlert("La foto es obligatoria", "error");
    setLoading(prev => ({ ...prev, action: true }));
    const { error } = await supabase.from('candidates').insert([formData]);
    if (!error) {
      setFormData({ name: '', party: '', photo_url: '' });
      showAlert("Candidato guardado");
      fetchCandidates();
    } else showAlert("Error en base de datos", 'error');
    setLoading(prev => ({ ...prev, action: false }));
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar este candidato?")) {
      await supabase.from('candidates').delete().eq('id', id);
      fetchCandidates();
    }
  };

  return (
    <Box sx={{ bgcolor: '#fff', minHeight: '100vh' }}>
      {/* Header Fijo para Móvil */}
      <Box sx={{ bgcolor: '#1a237e', color: 'white', p: 3, pt: 6, borderRadius: '0 0 24px 24px' }}>
        <Container maxWidth="sm">
          <Typography variant="h5" sx={{ fontWeight: 800, textAlign: 'center' }}>
            Panel Electoral
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, textAlign: 'center' }}>
            Gestión de candidatos 2026
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="sm" sx={{ mt: -3, pb: 4, px: { xs: 0, sm: 2 } }}>
        <Stack spacing={3}>
          {/* Formulario Estilo Card con Ancho Completo */}
          <Card elevation={4} sx={{ 
            p: 3, 
            borderRadius: { xs: 0, sm: 4 }, 
            border: 'none',
            mx: { xs: 0, sm: 'auto' } 
          }}>
            <form onSubmit={handleSubmit}>
              <Stack spacing={3} alignItems="center">
                <Box sx={{ position: 'relative' }}>
                  <Avatar 
                    src={formData.photo_url} 
                    sx={{ width: 110, height: 110, border: '4px solid #f0f2f5', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  >
                    {!formData.photo_url && <User size={45} color="#94a3b8" />}
                  </Avatar>
                  <IconButton 
                    component="label" 
                    sx={{ 
                      position: 'absolute', bottom: 0, right: 0, 
                      bgcolor: '#3b82f6', color: 'white',
                      '&:hover': { bgcolor: '#2563eb' },
                      boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
                    }}
                  >
                    <input hidden accept="image/*" type="file" onChange={handleFileUpload} />
                    {loading.upload ? <CircularProgress size={20} color="inherit" /> : <Camera size={20} />}
                  </IconButton>
                </Box>

                <Stack spacing={2} sx={{ width: '100%' }}>
                  <TextField fullWidth label="Nombre del candidato" variant="filled" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                  <TextField fullWidth label="Partido Político" variant="filled" value={formData.party} onChange={e => setFormData({...formData, party: e.target.value})} required />
                  
                  <Button 
                    type="submit" 
                    fullWidth 
                    variant="contained" 
                    disabled={loading.action || loading.upload}
                    sx={{ py: 2, borderRadius: 2, fontWeight: 800, fontSize: '1rem', textTransform: 'none' }}
                  >
                    {loading.action ? 'Registrando...' : 'Agregar Candidato'}
                  </Button>
                </Stack>
              </Stack>
            </form>
            {msg.text && <Alert severity={msg.type} sx={{ mt: 2, borderRadius: 2 }}>{msg.text}</Alert>}
          </Card>

          {/* Lista de Candidatos Mejorada */}
          <Box sx={{ px: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#1e293b' }}>
              Lista de Inscritos ({candidates.length})
            </Typography>
            
            <Stack spacing={1}>
              {candidates.map((cand) => (
                <Box 
                  key={cand.id} 
                  sx={{ 
                    display: 'flex', alignItems: 'center', gap: 2, p: 1.5,
                    bgcolor: '#f8fafc', borderRadius: 3, border: '1px solid #f1f5f9'
                  }}
                >
                  <Avatar src={cand.photo_url} variant="rounded" sx={{ width: 60, height: 60, borderRadius: 2 }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b' }}>{cand.name}</Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>{cand.party}</Typography>
                  </Box>
                  <IconButton onClick={() => handleDelete(cand.id)} sx={{ color: '#ef4444', bgcolor: '#fef2f2' }}>
                    <Trash2 size={18} />
                  </IconButton>
                </Box>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default CandidateManager;