# 🌿 Pastoral Climate Intelligence Platform (PCIP)

Climate intelligence for resilient pastoral communities in Northern Kenya.

## Overview

PCIP is a full-stack climate intelligence platform designed to help pastoralists, NGOs, and government agencies in Northern Kenya make data-driven decisions about livestock, grazing, and drought risk.

**Key Capabilities:**
- Real-time drought monitoring across 7 counties
- NDVI vegetation index from NASA MODIS satellites
- 7-day weather forecasts calibrated for Northern Kenya
- Interactive grazing condition maps (Leaflet)
- Water point locator with live availability status
- SMS alerts via Africa's Talking or Twilio
- Livestock advisory system with weekly recommendations
- Admin panel with data source management

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TailwindCSS, shadcn/ui, Recharts, Leaflet |
| Backend | NestJS, Node.js |
| Database | PostgreSQL + PostGIS |
| ORM | Prisma |
| SMS | Africa's Talking / Twilio |
| Weather | OpenWeatherMap API |
| Vegetation | NASA MODIS / Google Earth Engine |
| Deployment | Docker + Nginx |

---

## Project Structure

```
pcip/
├── frontend/               # Next.js application
│   ├── app/
│   │   ├── page.tsx               # Landing page
│   │   ├── dashboard/page.tsx     # Climate dashboard
│   │   ├── map/page.tsx           # Grazing condition map
│   │   ├── water-points/page.tsx  # Water point locator
│   │   ├── livestock/page.tsx     # Livestock advisories
│   │   ├── sms-alerts/page.tsx    # SMS alert registration
│   │   └── admin/page.tsx         # Admin panel
│   ├── components/
│   │   ├── layout/Sidebar.tsx     # Navigation sidebar
│   │   └── maps/GrazingMap.tsx    # Leaflet map component
│   └── lib/utils.ts
│
├── backend/                # NestJS application
│   ├── src/
│   │   ├── main.ts                # Entry point
│   │   ├── app.module.ts          # Root module
│   │   ├── prisma/                # Database service
│   │   ├── climate/               # Weather & drought services
│   │   ├── sms/                   # SMS alert service
│   │   ├── water-points/          # Water point endpoints
│   │   └── auth/                  # JWT authentication
│   └── prisma/schema.prisma       # Full database schema
│
├── docker-compose.yml      # Full stack deployment
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ with PostGIS extension
- Africa's Talking or Twilio account

### 1. Database Setup
```bash
# Start PostgreSQL with PostGIS
docker run -d \
  --name pcip-postgres \
  -e POSTGRES_DB=pcip_db \
  -e POSTGRES_USER=pcip_user \
  -e POSTGRES_PASSWORD=yourpassword \
  -p 5432:5432 \
  postgis/postgis:15-3.3
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your API keys

npm install
npx prisma migrate dev --name init
npx prisma db seed  # Optional: seed sample data
npm run start:dev
```

### 3. Frontend Setup
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 4. Docker (Full Stack)
```bash
# Copy and configure env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start everything
docker-compose up -d
```

---

## Environment Variables

### Backend (`backend/.env`)
```
DATABASE_URL=postgresql://pcip_user:password@localhost:5432/pcip_db
JWT_SECRET=your-secret-key
SMS_PROVIDER=africastalking  # or twilio
AFRICASTALKING_API_KEY=xxx
AFRICASTALKING_USERNAME=xxx
OPENWEATHER_API_KEY=xxx
```

### Frontend (`frontend/.env`)
```
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_MAPBOX_TOKEN=xxx  # Optional, Leaflet works without it
BACKEND_URL=http://localhost:4000
```

---

## API Endpoints

### Climate
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/climate/dashboard` | Platform-wide stats |
| GET | `/api/v1/climate/regions` | All monitored regions |
| GET | `/api/v1/climate/weather?regionId=` | Weather data |
| GET | `/api/v1/climate/vegetation?regionId=` | NDVI data |
| GET | `/api/v1/climate/drought?regionId=` | Drought status |
| GET | `/api/v1/climate/map-data` | All regions with climate indicators |

### Water Points
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/water-points` | List water points |
| GET | `/api/v1/water-points/:id` | Single water point |
| POST | `/api/v1/water-points` | Create (admin only) |

### SMS
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/sms/send` | Send bulk SMS (admin) |
| POST | `/api/v1/users/register` | Register user for alerts |

---

## SMS Alert Examples

### Drought Warning
```
⚠️ PCIP ALERT: Drought risk increasing in Marsabit County. 
Move livestock toward Laisamis grazing zones. Water at 
Bubisa Borehole remains available. pcip.ke
```

### Rainfall Forecast (Swahili)
```
🌧️ PCIP: Mvua inatarajiwa kaskazini mwa Turkana (15-25mm) 
siku 3 zijazo. Hamia mifugo kaskazini. Mawasiliano: 0800-PCIP
```

---

## Data Sources

| Source | Data Type | Frequency |
|--------|-----------|-----------|
| OpenWeatherMap | Weather forecasts | Every 6 hours |
| NASA MODIS Terra | NDVI vegetation index | Weekly |
| CHIRPS | Historical rainfall | Daily |
| NDMA Kenya | Drought indices | Weekly |
| Kenya Met Dept | Local forecasts | Daily |

---

## Performance Optimizations

For low-bandwidth environments:
- Skeleton loaders on all data-heavy components
- Dynamic imports for map components (Leaflet is heavy)
- API response caching with SWR
- Compressed JSON responses via NestJS compression middleware
- Image lazy loading
- Mobile-first responsive design

---

## Deployment

### Production (Docker)
```bash
docker-compose -f docker-compose.yml up -d
```

### Recommended Cloud Stack
- **Compute**: AWS EC2 t3.medium or DigitalOcean Droplet (4GB RAM)
- **Database**: AWS RDS PostgreSQL with PostGIS, or Supabase
- **SMS**: Africa's Talking (best coverage in Kenya)
- **CDN**: Cloudflare (free tier sufficient)
- **Monitoring**: Sentry for error tracking

---

## License
MIT — Built for open humanitarian use. NGOs and government agencies may deploy freely.

---

*Built with ❤️ for pastoralist communities in Northern Kenya*
