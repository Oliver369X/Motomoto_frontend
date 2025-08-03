-- Insertar datos de ejemplo para la plataforma

-- Insertar usuarios de ejemplo
INSERT INTO users (email, password_hash, first_name, last_name, user_type, kyc_status) VALUES
('admin@platform.com', '$2a$10$example', 'Admin', 'User', 'admin', 'approved'),
('investor1@example.com', '$2a$10$example', 'María', 'González', 'investor', 'approved'),
('investor2@example.com', '$2a$10$example', 'Carlos', 'Rodríguez', 'investor', 'approved'),
('owner1@example.com', '$2a$10$example', 'Ana', 'Pérez', 'owner', 'approved');

-- Insertar propiedades de ejemplo
INSERT INTO properties (
  title, description, address, city, property_type, surface_area, bedrooms, bathrooms,
  appraised_value, loan_amount, interest_rate, loan_term_months, ltv_ratio,
  status, funding_progress, images
) VALUES
(
  'Departamento en Equipetrol',
  'Moderno departamento de 3 dormitorios en la zona más exclusiva de Santa Cruz. Cuenta con acabados de primera, vista panorámica y acceso a amenidades completas.',
  'Av. San Martín #456, Equipetrol',
  'Santa Cruz',
  'Departamento',
  120.50,
  3,
  2,
  104166.00,
  50000.00,
  11.00,
  36,
  48.00,
  'funding',
  65.5,
  ARRAY['/placeholder.svg?height=400&width=600', '/placeholder.svg?height=400&width=600', '/placeholder.svg?height=400&width=600']
),
(
  'Casa en Miraflores',
  'Hermosa casa familiar de 4 dormitorios en Miraflores, La Paz. Ubicación privilegiada con fácil acceso a servicios y transporte público.',
  'Calle Rosendo Gutiérrez #789',
  'La Paz',
  'Casa',
  180.00,
  4,
  3,
  125000.00,
  60000.00,
  10.50,
  48,
  48.00,
  'funding',
  23.8,
  ARRAY['/placeholder.svg?height=400&width=600', '/placeholder.svg?height=400&width=600', '/placeholder.svg?height=400&width=600']
),
(
  'Oficina Comercial Centro',
  'Oficina comercial en el centro de Santa Cruz, ideal para inversión. Excelente ubicación comercial con alto flujo peatonal.',
  'Calle Libertad #123, Centro',
  'Santa Cruz',
  'Oficina',
  85.00,
  0,
  1,
  75000.00,
  35000.00,
  12.00,
  24,
  46.67,
  'approved',
  0,
  ARRAY['/placeholder.svg?height=400&width=600', '/placeholder.svg?height=400&width=600']
);
