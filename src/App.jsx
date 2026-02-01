import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';

// Importación de componentes
import Home from './components/Home/Home';
import Survey from './components/Survey';
import Results from './components/results/Results';
import PollingStations from './components/PollingStations';
import CandidateManager from './components/CandidateManager'; // <-- Nuevo componente
import Navbar from './components/Navbar';
import AuthPage from './components/Login';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1a237e' }, // Ajustado al azul oscuro que usamos
    secondary: { main: '#3b82f6' },
    background: { default: '#f8fafc' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 900 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
          width: '100%',
          overflowX: 'hidden',
          backgroundColor: '#f8fafc',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: '100vh',
            width: '100%',
            position: 'relative'
          }}
        >
          <Navbar />
          
          <Box 
            component="main" 
            sx={{ 
              flexGrow: 1, 
              width: '100%',
              maxWidth: '100%', 
              overflowX: 'hidden',
            }}
          >
            <Routes>
              {/* Rutas principales */}
              <Route path="/" element={<Home />} />
              <Route path="/encuesta" element={<Survey />} />
              <Route path="/resultados" element={<Results />} />
              <Route path="/lugares" element={<PollingStations />} />
              
              {/* Gestión de Candidatos con Cloudinary */}
              <Route path="/candidatos" element={<CandidateManager />} />
              
              {/* Autenticación */}
              <Route path="/login" element={<AuthPage />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;