# 🏠 Hipoteca - Plataforma de Inversión Inmobiliaria con Blockchain

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-13+-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-06B6D4.svg)

*Democratizando las inversiones inmobiliarias a través de la tecnología blockchain*

[Demo en Vivo](https://hipoteca-demo.vercel.app) • [Documentación](https://docs.hipoteca.com) • [Reporte de Issues](https://github.com/tu-usuario/hipoteca/issues)

</div>

---

## 🌟 Descripción

**Hipoteca** es una plataforma innovadora que revoluciona el sector inmobiliario al conectar propietarios que buscan financiamiento con inversores que buscan rendimientos atractivos. Utilizando la tecnología blockchain, garantizamos transparencia total, seguridad en las transacciones y trazabilidad completa de todas las operaciones.

### 🎯 Problema que Resolvemos

- **Para Propietarios**: Dificultad para acceder a financiamiento rápido y flexible
- **Para Inversores**: Falta de oportunidades de inversión inmobiliaria accesibles y transparentes
- **Para el Sector**: Ausencia de transparencia y confianza en las transacciones inmobiliarias

### 💡 Nuestra Solución

Una plataforma descentralizada que utiliza smart contracts para automatizar y asegurar todas las transacciones, eliminando intermediarios y reduciendo costos mientras aumenta la transparencia.

## ✨ Características Principales

### 🏪 Para Inversores
- **Marketplace de Inversiones**: Explora oportunidades de inversión inmobiliaria verificadas y categorizadas
- **Calculadora Avanzada**: Simula retornos potenciales con datos de mercado en tiempo real
- **Dashboard Inteligente**: Monitorea tus inversiones, rendimientos y métricas de performance
- **Portfolio Diversificado**: Invierte desde pequeñas cantidades en múltiples propiedades

### 🏡 Para Propietarios
- **Solicitud Simplificada**: Proceso de financiamiento streamlined con documentación digital
- **Valoración Automática**: Sistema de tasación basado en IA y datos de mercado
- **Gestión de Préstamos**: Dashboard para administrar pagos, intereses y comunicación con inversores
- **Transparencia Total**: Seguimiento en tiempo real del estado de tu financiamiento

### 🔐 Seguridad y Transparencia
- **Blockchain Integration**: Todas las transacciones registradas inmutablemente
- **Smart Contracts**: Automatización de pagos y distribución de ganancias
- **KYC/AML Verification**: Proceso robusto de verificación de identidad
- **Wallet Connection**: Integración seamless con wallets populares (MetaMask, WalletConnect, etc.)

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: Next.js 13+ (App Router)
- **Lenguaje**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Estado**: Zustand / React Query

### Blockchain
- **Framework**: Scaffold-ETH 2.0
- **Biblioteca Web3**: Ethers.js v6
- **Autenticación**: Web3Auth
- **Red**: Ethereum / Polygon

### Backend & Base de Datos
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth + Web3Auth
- **Storage**: Supabase Storage / IPFS
- **API**: Next.js API Routes

### DevOps & Deployment
- **Hosting**: Vercel
- **CI/CD**: GitHub Actions
- **Monitoreo**: Vercel Analytics
- **Testing**: Jest + Cypress

## 🚀 Inicio Rápido

### Prerrequisitos

```bash
Node.js >= 18.0.0
pnpm >= 8.0.0 (recomendado) o npm >= 9.0.0
Git
Wallet compatible (MetaMask, etc.)
```

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Oliver369X/Motomoto_frontend.git
   cd Motomoto_frontend
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   # o
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env.local
   ```
   
   Edita `.env.local` con tus configuraciones:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # Web3Auth
   NEXT_PUBLIC_WEB3AUTH_CLIENT_ID=your_web3auth_client_id
   
   # Blockchain
   NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_api_key
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   ```

4. **Iniciar el servidor de desarrollo**
   ```bash
   pnpm dev
   # o
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📁 Estructura del Proyecto

```
hipoteca/
├── app/                    # Next.js App Router
│   ├── (dashboard)/       # Rutas del dashboard
│   ├── (marketing)/       # Páginas de marketing
│   └── api/               # API routes
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes base (shadcn/ui)
│   └── features/         # Componentes específicos
├── lib/                  # Utilidades y configuraciones
├── hooks/                # Custom React hooks
├── styles/               # Estilos globales
├── public/               # Assets estáticos
└── contracts/            # Smart contracts
```

## 🚢 Despliegue

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftu-usuario%2Fhipoteca)

### Manual

1. **Build del proyecto**
   ```bash
   pnpm build
   ```

2. **Deploy a tu plataforma preferida**
   - Vercel: `vercel --prod`
   - Netlify: `netlify deploy --prod`
   - Railway: `railway deploy`

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Test coverage
pnpm test:coverage
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor lee nuestra [Guía de Contribución](CONTRIBUTING.md) para más detalles.

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🗺️ Roadmap

- [ ] **Q3 2025**: Lanzamiento MVP en testnet
- [ ] **Q4 2025**: Integración con múltiples blockchains
- [ ] **Q4 2025**: Lanzamiento en mainnet
- [ ] **Q1 2026**: Mobile app (React Native)
- [ ] **2025**: Integración con DeFi protocols


---

<div align="center">
  <strong>Hecho con ❤️ por el equipo de Motomoto</strong>
</div>