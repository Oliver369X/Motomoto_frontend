-- Crear las tablas principales para la plataforma de inversión inmobiliaria

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  user_type VARCHAR(20) CHECK (user_type IN ('investor', 'owner', 'admin')) DEFAULT 'investor',
  kyc_status VARCHAR(20) CHECK (kyc_status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  wallet_address VARCHAR(42),
  two_factor_enabled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de propiedades
CREATE TABLE IF NOT EXISTS properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  address TEXT,
  city VARCHAR(100),
  property_type VARCHAR(50),
  surface_area DECIMAL(10,2),
  bedrooms INTEGER,
  bathrooms INTEGER,
  amenities TEXT[],
  appraised_value DECIMAL(15,2),
  loan_amount DECIMAL(15,2),
  interest_rate DECIMAL(5,2),
  loan_term_months INTEGER,
  ltv_ratio DECIMAL(5,2),
  status VARCHAR(20) CHECK (status IN ('pending', 'approved', 'funding', 'funded', 'completed')) DEFAULT 'pending',
  funding_progress DECIMAL(5,2) DEFAULT 0,
  minimum_investment DECIMAL(10,2) DEFAULT 100,
  images TEXT[],
  documents TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de inversiones
CREATE TABLE IF NOT EXISTS investments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  investor_id UUID REFERENCES users(id),
  property_id UUID REFERENCES properties(id),
  amount DECIMAL(15,2) NOT NULL,
  transaction_hash VARCHAR(66),
  status VARCHAR(20) CHECK (status IN ('pending', 'confirmed', 'cancelled')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de pagos de intereses
CREATE TABLE IF NOT EXISTS interest_payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  investment_id UUID REFERENCES investments(id),
  amount DECIMAL(15,2) NOT NULL,
  payment_date DATE,
  transaction_hash VARCHAR(66),
  status VARCHAR(20) CHECK (status IN ('pending', 'paid', 'overdue')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de documentos KYC
CREATE TABLE IF NOT EXISTS kyc_documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  document_type VARCHAR(50),
  file_url TEXT,
  status VARCHAR(20) CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_investments_investor ON investments(investor_id);
CREATE INDEX IF NOT EXISTS idx_investments_property ON investments(property_id);
