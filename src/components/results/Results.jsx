import React, { useEffect, useState } from 'react';
import { Box, LinearProgress, Container } from '@mui/material';
import { supabase } from '../../lib/supabase'; 
import ResultCard from './ResultCard';
import ResultsBanner from './ResultsBanner';
import ResultsTable from './ResultsTable'; // Importamos la nueva tabla

const Results = () => {
  const [candidates, setCandidates] = useState([]);
  const [totals, setTotals] = useState({ votes: 0, registered: 0, guests: 0 });
  const [loading, setLoading] = useState(true);

  const fetchRealData = async () => {
    try {
      setLoading(true);
      const [candRes, officialVotesRes, guestVotesRes, locRes] = await Promise.all([
        supabase.from('candidates').select('*'),
        supabase.from('responses').select('candidate_id, location_id'),
        supabase.from('responses_guests').select('candidate_id, location_id'),
        supabase.from('locations').select('*')
      ]);

      if (candRes.error) throw candRes.error;

      const allOfficial = officialVotesRes.data || [];
      const allGuests = guestVotesRes.data || [];
      const allLocations = locRes.data || [];
      const totalAll = allOfficial.length + allGuests.length;

      const processed = candRes.data.map(c => {
        const hisOfficial = allOfficial.filter(v => v.candidate_id === c.id);
        const hisGuests = allGuests.filter(v => v.candidate_id === c.id);
        const hisTotalVotes = [...hisOfficial, ...hisGuests];

        const locationCounts = {};
        hisTotalVotes.forEach(v => {
          if (v.location_id) {
            locationCounts[v.location_id] = (locationCounts[v.location_id] || 0) + 1;
          }
        });

        const detailedLocations = allLocations.map(loc => {
          const vCount = locationCounts[loc.id] || 0;
          return {
            zona_nombre: loc.zona_nombre,
            centro_poblado: loc.centro_poblado,
            tipo_zona: loc.tipo_zona,
            votes: vCount,
            percentage: hisTotalVotes.length > 0 
              ? ((vCount / hisTotalVotes.length) * 100).toFixed(1) 
              : 0
          };
        }).filter(loc => loc.votes > 0).sort((a, b) => b.votes - a.votes);

        const cpAgrupados = {};
        detailedLocations.forEach(loc => {
          cpAgrupados[loc.centro_poblado] = (cpAgrupados[loc.centro_poblado] || 0) + loc.votes;
        });

        const topCP = Object.entries(cpAgrupados).sort((a, b) => b[1] - a[1])[0];

        return {
          ...c,
          votes: hisTotalVotes.length,
          registered: hisOfficial.length,
          guests: hisGuests.length,
          rating: totalAll > 0 ? ((hisTotalVotes.length / totalAll) * 5).toFixed(1) : "0.0",
          topLocation: topCP ? topCP[0] : "Sin votos",
          locationStats: detailedLocations
        };
      }).sort((a, b) => b.votes - a.votes);

      setTotals({ votes: totalAll, registered: allOfficial.length, guests: allGuests.length });
      setCandidates(processed);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRealData(); }, []);

  if (loading) return <LinearProgress sx={{ bgcolor: '#1e1b4b', height: 6 }} />;

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', bgcolor: '#f1f5f9', pb: 10 }}>
      
      {/* 1. Banner Superior */}
      <ResultsBanner totalVotes={totals.votes} />

      <Container maxWidth="lg">
        {/* 2. Grilla de Tarjetas */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
          gap: 3, 
          mb: 6 
        }}>
          {candidates.map((c) => (
            <ResultCard key={c.id} candidate={c} totalVotes={totals.votes} />
          ))}
        </Box>

        {/* 3. Tabla de Resumen (Extraída) */}
        <ResultsTable candidates={candidates} />
        
      </Container>
    </Box>
  );
};

export default Results;