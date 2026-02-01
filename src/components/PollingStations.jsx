import {
  Container, Typography, Box, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Button, TextField, Dialog,
  DialogTitle, DialogContent, DialogActions, FormControl, InputLabel,
  Select, MenuItem, Chip, IconButton, Stack, CircularProgress
} from '@mui/material';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const PollingStations = () => {
  const [pollingStations, setPollingStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingStation, setEditingStation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    centro_poblado: '',
    tipo_zona: 'Barrio',
    zona_nombre: ''
  });

  const fetchStations = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('locations')
      .select('*')
      .order('centro_poblado', { ascending: true });
    
    if (error) console.error('Error fetching locations:', error);
    else setPollingStations(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchStations(); }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOpenDialog = (station = null) => {
    if (station) {
      setEditingStation(station);
      setFormData({
        centro_poblado: station.centro_poblado,
        tipo_zona: station.tipo_zona,
        zona_nombre: station.zona_nombre
      });
    } else {
      setEditingStation(null);
      setFormData({ centro_poblado: '', tipo_zona: 'Barrio', zona_nombre: '' });
    }
    setOpenDialog(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ELIMINAMOS EL CAMPO 'name' PORQUE NO EXISTE EN TU SQL
      const payload = {
        centro_poblado: formData.centro_poblado,
        tipo_zona: formData.tipo_zona,
        zona_nombre: formData.zona_nombre
      };

      let error;
      if (editingStation) {
        const { error: updateError } = await supabase
          .from('locations')
          .update(payload)
          .eq('id', editingStation.id);
        error = updateError;
      } else {
        const { error: insertError } = await supabase
          .from('locations')
          .insert([payload]);
        error = insertError;
      }

      if (error) throw error;

      fetchStations();
      setOpenDialog(false);
    } catch (error) {
      alert("Error al guardar: " + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar esta ubicación?")) {
      const { error } = await supabase.from('locations').delete().eq('id', id);
      if (error) alert("Error al eliminar: " + error.message);
      else fetchStations();
    }
  };

  const filteredStations = pollingStations.filter(s => 
    s.centro_poblado.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.zona_nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh', pb: 8, pt: 4 }}>
      <Container maxWidth="md">
        <Box sx={{ mb: 4, textAlign: 'left' }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#1a237e' }}>
            Ubicaciones Territoriales
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gestión de Centros Poblados y Zonas
          </Typography>
        </Box>

        <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{ startAdornment: <Search size={18} style={{marginRight: 8}} /> }}
            sx={{ bgcolor: 'white', borderRadius: 2 }}
          />
          <Button
            variant="contained"
            startIcon={<Plus size={20} />}
            onClick={() => handleOpenDialog()}
            sx={{ px: 4, bgcolor: '#1a237e', fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
          >
            Agregar
          </Button>
        </Box>

        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }}>
          {loading ? (
            <Box sx={{ p: 5, textAlign: 'center' }}><CircularProgress /></Box>
          ) : (
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800 }}>CENTRO POBLADO</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>TIPO / ZONA</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 800 }}>ACCIONES</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredStations.length > 0 ? (
                  filteredStations.map((station) => (
                    <TableRow key={station.id} hover>
                      <TableCell sx={{ fontWeight: 700, color: '#1e3a8a' }}>
                        {station.centro_poblado}
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip label={station.tipo_zona} size="small" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800 }} />
                          <Typography variant="body2">{station.zona_nombre}</Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton onClick={() => handleOpenDialog(station)} color="primary"><Edit2 size={16} /></IconButton>
                        <IconButton onClick={() => handleDelete(station.id)} color="error"><Trash2 size={16} /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                      No se encontraron ubicaciones.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </TableContainer>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="xs">
          <DialogTitle sx={{ fontWeight: 800 }}>Configurar Ubicación</DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField 
                fullWidth label="Centro Poblado Matriz" name="centro_poblado" 
                value={formData.centro_poblado} onChange={handleInputChange} 
                variant="filled" InputProps={{ disableUnderline: true, sx: { borderRadius: 2 } }} 
              />
              <FormControl variant="filled">
                <InputLabel>Tipo de Zona</InputLabel>
                <Select name="tipo_zona" value={formData.tipo_zona} onChange={handleInputChange} disableUnderline sx={{ borderRadius: 2 }}>
                  <MenuItem value="Caserío">Caserío</MenuItem>
                  <MenuItem value="AA.HH.">AA.HH.</MenuItem>
                  <MenuItem value="Barrio">Barrio</MenuItem>
                  <MenuItem value="Urbanización">Urbanización</MenuItem>
                </Select>
              </FormControl>
              <TextField 
                fullWidth label="Nombre de la Zona" name="zona_nombre" 
                value={formData.zona_nombre} onChange={handleInputChange} 
                variant="filled" InputProps={{ disableUnderline: true, sx: { borderRadius: 2 } }} 
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setOpenDialog(false)} sx={{ color: '#64748b' }}>Cancelar</Button>
            <Button onClick={handleSubmit} variant="contained" sx={{ bgcolor: '#1a237e', borderRadius: 2 }}>
              {editingStation ? 'Actualizar' : 'Guardar'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default PollingStations;