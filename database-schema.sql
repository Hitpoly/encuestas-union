-- Enhanced Database Schema for Voting Application
-- This schema provides proper relationships, constraints, and security measures

-- Enable UUID extension if needed
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create registradores table (Administrators)
CREATE TABLE IF NOT EXISTS registradores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create candidates table
CREATE TABLE IF NOT EXISTS candidates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    party VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create locations table (Voting points)
CREATE TABLE IF NOT EXISTS locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create responses table (Votes)
CREATE TABLE IF NOT EXISTS responses (
    id SERIAL PRIMARY KEY,
    apellido_votante VARCHAR(100) NOT NULL,
    candidate_id INTEGER REFERENCES candidates(id) ON DELETE SET NULL,
    location_id INTEGER REFERENCES locations(id) ON DELETE CASCADE,
    registrador_id INTEGER REFERENCES registradores(id) ON DELETE CASCADE,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    created_at TIMESTAMP DEFAULT NOW(),
    
    -- Prevent duplicate votes from the same person at the same location
    UNIQUE(apellido_votante, location_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_responses_candidate_id ON responses(candidate_id);
CREATE INDEX IF NOT EXISTS idx_responses_location_id ON responses(location_id);
CREATE INDEX IF NOT EXISTS idx_responses_registrador_id ON responses(registrador_id);
CREATE INDEX IF NOT EXISTS idx_responses_created_at ON responses(created_at);
CREATE INDEX IF NOT EXISTS idx_candidates_name ON candidates(name);
CREATE INDEX IF NOT EXISTS idx_locations_name ON locations(name);

-- Create triggers to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_registradores_updated_at ON registradores;
CREATE TRIGGER update_registradores_updated_at
    BEFORE UPDATE ON registradores
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_candidates_updated_at ON candidates;
CREATE TRIGGER update_candidates_updated_at
    BEFORE UPDATE ON candidates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_locations_updated_at ON locations;
CREATE TRIGGER update_locations_updated_at
    BEFORE UPDATE ON locations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for testing
INSERT INTO registradores (nombre, apellido, email, password_hash) VALUES 
('Admin', 'Principal', 'admin@votacion.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj0Fts3WbCji') -- password: admin123
ON CONFLICT (email) DO NOTHING;

INSERT INTO candidates (name, party) VALUES 
('Juan Pérez', 'Partido A'),
('María Gómez', 'Partido B'),
('Carlos Rodríguez', 'Partido C')
ON CONFLICT DO NOTHING;

INSERT INTO locations (name, city, address) VALUES 
('Colegio Central', 'La Unión', 'Av. Principal 123'),
('Escuela del Norte', 'La Unión', 'Calle Norte 456'),
('Centro Comunitario', 'La Unión', 'Plaza Central 789')
ON CONFLICT DO NOTHING;

-- Create a view for results summary
CREATE OR REPLACE VIEW results_summary AS
SELECT 
    c.name as candidate_name,
    c.party as candidate_party,
    COUNT(r.id) as total_votes,
    ROUND(
        (COUNT(r.id) * 100.0 / (
            SELECT COUNT(*) FROM responses WHERE candidate_id IS NOT NULL
        )), 2
    ) as percentage
FROM candidates c
LEFT JOIN responses r ON c.id = r.candidate_id
GROUP BY c.id, c.name, c.party
ORDER BY total_votes DESC;

-- Create a view for voting statistics
CREATE OR REPLACE VIEW voting_statistics AS
SELECT 
    COUNT(DISTINCT r.apellido_votante) as total_voters,
    COUNT(r.id) as total_votes,
    COUNT(DISTINCT r.location_id) as active_locations,
    COUNT(DISTINCT r.registrador_id) as active_registradores,
    MIN(r.created_at) as first_vote,
    MAX(r.created_at) as last_vote
FROM responses r;

-- Grant permissions (adjust based on your Supabase setup)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_service_role;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_service_role;

-- Enable Row Level Security (RLS) if needed for additional security
-- ALTER TABLE registradores ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE responses ENABLE ROW LEVEL SECURITY;