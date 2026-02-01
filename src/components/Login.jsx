import React, { useState } from 'react';
import {
  Box, Container, Paper, Typography, TextField, Button, IconButton,
  InputAdornment, Stack, Tab, Tabs, Avatar, Alert
} from '@mui/material';
import { Eye, EyeOff, LogIn, UserPlus, Mail, Lock, User, Fingerprint } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const AuthPage = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0); 
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    password: '',
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setErrorMsg('');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      if (tabValue === 1) {
        // --- LÓGICA DE REGISTRO EN LA TABLA 'usuarios' ---
        const { error } = await supabase
          .from('usuarios') // Cambio de 'registradores' a 'usuarios'
          .insert([
            { 
              nombre: formData.name, 
              apellido: formData.lastName, 
              email: formData.email, 
              password: formData.password,
              rol_id: 3 // Se asigna automáticamente como Votante
            }
          ]);
        
        if (error) throw error;
        alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
        setTabValue(0);
      } else {
        // --- LÓGICA DE LOGIN EN LA TABLA 'usuarios' ---
        const { data, error } = await supabase
          .from('usuarios') // Cambio de 'registradores' a 'usuarios'
          .select('*')
          .eq('email', formData.email)
          .eq('password', formData.password)
          .single();

        if (error || !data) throw new Error("Credenciales incorrectas");
        
        // Al guardar el usuario, ahora incluirá su rol_id para el Navbar
        localStorage.setItem('user', JSON.stringify(data));
        navigate('/');
      }
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  const textFieldStyle = {
    '& .MuiInput-underline:after': { borderBottomColor: '#3b82f6' },
    '& .MuiInputLabel-root.Mui-focused': { color: '#3b82f6' },
  };

  return (
    <Box sx={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="xs">
        <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', bgcolor: 'white', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <Tabs value={tabValue} onChange={handleTabChange} variant="fullWidth" sx={{ borderBottom: '1px solid #e2e8f0', '& .MuiTabs-indicator': { height: 3, bgcolor: '#3b82f6' } }}>
            <Tab icon={<LogIn size={18} />} label="Entrar" sx={{ fontWeight: 700, textTransform: 'none' }} />
            <Tab icon={<UserPlus size={18} />} label="Registro" sx={{ fontWeight: 700, textTransform: 'none' }} />
          </Tabs>

          <Box sx={{ p: 4 }}>
            {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}
            
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
              <Avatar sx={{ bgcolor: '#eff6ff', color: '#1a237e', width: 60, height: 60, mb: 1.5 }}>
                <Fingerprint size={32} />
              </Avatar>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a237e' }}>
                {tabValue === 0 ? '¡Hola de nuevo!' : 'Crea tu cuenta'}
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                {tabValue === 1 && (
                  <>
                    <TextField fullWidth label="Nombre" name="name" variant="standard" required onChange={handleInputChange} sx={textFieldStyle} InputProps={{ startAdornment: <InputAdornment position="start"><User size={20} color="#94a3b8" /></InputAdornment> }} />
                    <TextField fullWidth label="Apellido" name="lastName" variant="standard" required onChange={handleInputChange} sx={textFieldStyle} InputProps={{ startAdornment: <InputAdornment position="start"><User size={20} color="#94a3b8" /></InputAdornment> }} />
                  </>
                )}

                <TextField fullWidth label="Email" name="email" type="email" variant="standard" required onChange={handleInputChange} sx={textFieldStyle} InputProps={{ startAdornment: <InputAdornment position="start"><Mail size={20} color="#94a3b8" /></InputAdornment> }} />

                <TextField fullWidth label="Contraseña" name="password" type={showPassword ? 'text' : 'password'} variant="standard" required onChange={handleInputChange} sx={textFieldStyle} InputProps={{ startAdornment: <InputAdornment position="start"><Lock size={20} color="#94a3b8" /></InputAdornment>, endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} size="small">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </IconButton>
                  </InputAdornment>
                ) }} />

                <Button type="submit" fullWidth variant="contained" disabled={loading} disableElevation sx={{ py: 1.5, mt: 2, borderRadius: 2, fontWeight: 800, bgcolor: '#1a237e', textTransform: 'none', '&:hover': { bgcolor: '#0d1642' } }}>
                  {loading ? 'Procesando...' : (tabValue === 0 ? 'Ingresar' : 'Registrarme')}
                </Button>
              </Stack>
            </form>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default AuthPage;