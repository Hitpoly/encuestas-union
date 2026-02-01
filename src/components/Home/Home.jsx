import React, { useState, useEffect } from 'react';
import { Box, Button, Container, Skeleton, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';

import HeroBanner from './HeroBanner';
import CandidateCard from './CandidateCard';

const Home = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [stats, setStats] = useState({ totalVotes: 0, participation: 'Iniciando' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        
        // 1. Traer candidatos y votos de AMBAS tablas en paralelo
        const [candRes, officialVotesRes, guestVotesRes] = await Promise.all([
          supabase.from('candidates').select('*'),
          supabase.from('responses').select('candidate_id'), // Votos de registrados
          supabase.from('responses_guests').select('candidate_id') // Votos de invitados
        ]);

        if (candRes.error) throw candRes.error;

        // 2. Combinar todos los votos en un solo array
        const allVotes = [
          ...(officialVotesRes.data || []),
          ...(guestVotesRes.data || [])
        ];

        // 3. Calcular votos por candidato usando la lista combinada
        const votesByCandidate = candRes.data.map(c => {
          const count = allVotes.filter(v => v.candidate_id === c.id).length;
          return {
            ...c,
            votes: count
          };
        });

        // 4. Calcular ranking y estrellas
        const maxVotes = Math.max(...votesByCandidate.map(c => c.votes), 0);
        const ranked = votesByCandidate.map(c => ({
          ...c,
          stars: maxVotes > 0 ? (c.votes / maxVotes) * 5 : 0
        })).sort((a, b) => b.votes - a.votes);

        setCandidates(ranked);
        setStats({
          totalVotes: allVotes.length,
          participation: allVotes.length > 0 ? 'Activa' : 'Sin votos' 
        });

      } catch (error) {
        console.error("Error cargando estadísticas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f1f5f9', py: { xs: 2, md: 4 } }}>
      <Container maxWidth="lg">
        
        <HeroBanner totalVotes={stats.totalVotes} participation={stats.participation} />

        <Box sx={{ bgcolor: '#fff', borderRadius: 6, p: { xs: 2, md: 6 }, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 900, mb: 4, color: '#0f172a', px: 1 }}>
            Candidatos Oficiales
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1.5, md: 3 } }}>
            {loading ? (
              [1, 2, 3, 4].map(i => (
                <Skeleton key={i} variant="rectangular" height={250} sx={{ borderRadius: 4, width: { xs: 'calc(50% - 6px)', md: 'calc(25% - 24px)' } }} />
              ))
            ) : (
              candidates.map(candidate => (
                <CandidateCard 
                  key={candidate.id} 
                  {...candidate} 
                  // Asegúrate de que CandidateCard use la prop 'votes'
                />
              ))
            )}
          </Box>
        </Box>

        <Box sx={{ 
          bgcolor: '#fff', borderRadius: 6, p: { xs: 5, md: 8 }, textAlign: 'center', 
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)', border: '2px dashed #e2e8f0' 
        }}>
          <Button
            onClick={() => navigate('/encuesta')}
            variant="contained"
            endIcon={<ArrowRight />}
            sx={{
              px: { xs: 4, md: 10 }, py: 2.5, borderRadius: 4,
              backgroundColor: '#1e1b4b', fontWeight: 900, fontSize: '1.1rem', textTransform: 'none'
            }}
          >
            Participar en la Encuesta
          </Button>
        </Box>

      </Container>
    </Box>
  );
};

export default Home;