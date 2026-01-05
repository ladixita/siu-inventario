# 🚀 Guía DevOps - SIU Inventario

Recomendaciones económicas para desplegar tu aplicación Angular + Backend.

## 📋 Índice
- [Resumen Ejecutivo](#resumen-ejecutivo)
- [Arquitectura Recomendada](#arquitectura-recomendada)
- [Opciones de Infraestructura](#opciones-de-infraestructura)
- [Costos Estimados](#costos-estimados)
- [Configuración Paso a Paso](#configuración-paso-a-paso)
- [Alternativas](#alternativas)

---

## 💰 Resumen Ejecutivo

**Mi recomendación económica**:
- **Frontend (Angular)**: Vercel (GRATIS)
- **Backend**: Render.com (GRATIS o $7/mes)
- **Base de Datos**: Supabase (GRATIS)
- **Costo total**: $0-7 USD/mes

---

## 🏗️ Arquitectura Recomendada

```
┌─────────────────────────────────────────────────────┐
│                     USUARIOS                        │
└───────────────┬─────────────────────────────────────┘
                │
                ▼
┌───────────────────────────────────────────────────┐
│         FRONTEND (Angular 21)                     │
│         Vercel / Netlify / Cloudflare             │
│         - CDN Global                              │
│         - SSL automático                          │
│         - Deploy desde Git                        │
│         COSTO: GRATIS                             │
└────────────┬──────────────────────────────────────┘
             │
             │ API REST
             ▼
┌───────────────────────────────────────────────────┐
│         BACKEND (Node.js / Python / Java)         │
│         Render.com / Railway / Fly.io             │
│         - Autoscaling                             │
│         - Health checks                           │
│         - Logs                                    │
│         COSTO: $0-7 USD/mes                       │
└────────────┬──────────────────────────────────────┘
             │
             │ SQL/NoSQL
             ▼
┌───────────────────────────────────────────────────┐
│         BASE DE DATOS                             │
│         Supabase / Railway / PlanetScale          │
│         - Backups automáticos                     │
│         - API REST generada                       │
│         - Panel de administración                 │
│         COSTO: GRATIS                             │
└───────────────────────────────────────────────────┘
```

---

## 🌐 Opciones de Infraestructura

### 1️⃣ FRONTEND (Angular 21)

| Proveedor | Free Tier | Ventajas | Desventajas |
|-----------|-----------|----------|-------------|
| **Vercel** ⭐ | ✅ 100GB bandwidth | • Deploy automático desde Git<br>• CDN global ultra-rápido<br>• SSL gratis<br>• Preview deployments | • Solo 100GB/mes gratis |
| **Netlify** | ✅ 100GB bandwidth | • Muy fácil de usar<br>• Forms integrados<br>• Functions serverless | • Similar a Vercel |
| **Cloudflare Pages** | ✅ Ilimitado | • Bandwidth ilimitado<br>• CDN de Cloudflare | • Menos integraciones |
| **GitHub Pages** | ✅ 100GB/mes | • Gratis total<br>• Deploy desde repo | • Sin serverless functions |

**Mi recomendación**: **Vercel** - Es el líder para SPAs como Angular.

---

### 2️⃣ BACKEND (API)

| Proveedor | Free Tier | Ventajas | Desventajas |
|-----------|-----------|----------|-------------|
| **Render.com** ⭐ | ✅ Sí (con limitaciones)<br>💰 $7/mes básico | • Fácil configuración<br>• Auto-deploy desde Git<br>• PostgreSQL incluido<br>• Health checks | • Free tier se duerme después de inactividad |
| **Railway** | 💰 $5/mes (sin free tier) | • Excelente UX<br>• PostgreSQL incluido<br>• Variables de entorno<br>• Logs en tiempo real | • Sin free tier desde 2023 |
| **Fly.io** | ✅ $0 (3 VMs pequeñas) | • Deploys globales<br>• Dockerfile personalizado<br>• Buen rendimiento | • Configuración más técnica |
| **Heroku** | 🚫 (eliminó free tier) | • Muy conocido<br>• Muchos addons | • Ya no tiene plan gratuito |

**Mi recomendación**: **Render.com** - Balance perfecto entre precio y facilidad.

---

### 3️⃣ BASE DE DATOS

| Proveedor | Free Tier | Ventajas | Desventajas |
|-----------|-----------|----------|-------------|
| **Supabase** ⭐ | ✅ 500MB PostgreSQL<br>✅ 1GB bandwidth | • PostgreSQL completo<br>• API REST automática<br>• Auth incluido<br>• Dashboard visual<br>• Real-time subscriptions | • Límite de 500MB |
| **Railway** | 💰 Incluido en $5/mes | • PostgreSQL<br>• Integración perfecta<br>• Backups | • Sin free tier |
| **PlanetScale** | ✅ 5GB MySQL | • MySQL serverless<br>• Branching de DB<br>• Sin downtime en deploys | • Solo MySQL (no Postgres) |
| **MongoDB Atlas** | ✅ 512MB | • NoSQL<br>• Buena docs<br>• Clusters globales | • Modelo NoSQL (diferente) |

**Mi recomendación**: **Supabase** - Incluye PostgreSQL + API REST + Auth gratis.

---

## 💵 Costos Estimados

### Opción 1: TODO GRATIS (Desarrollo/POC)
```
✅ Frontend:  Vercel (GRATIS)
✅ Backend:   Render.com Free (GRATIS, con sleep)
✅ Database:  Supabase (GRATIS, 500MB)
────────────────────────────────
📊 TOTAL: $0 USD/mes
```
**Limitaciones**:
- Backend se "duerme" después de 15 min de inactividad (tarda 30s en despertar)
- Base de datos limitada a 500MB
- Ideal para: desarrollo, demos, MVP

---

### Opción 2: PRODUCCIÓN PEQUEÑA (Recomendada)
```
✅ Frontend:  Vercel (GRATIS)
💰 Backend:   Render.com Starter ($7/mes)
✅ Database:  Supabase Free (GRATIS)
────────────────────────────────
📊 TOTAL: $7 USD/mes
```
**Beneficios**:
- Backend siempre activo (sin sleep)
- 512MB RAM
- Ideal para: producción pequeña, startups

---

### Opción 3: PRODUCCIÓN MEDIA
```
✅ Frontend:  Vercel Pro ($20/mes) - opcional
💰 Backend:   Render.com Pro ($25/mes)
💰 Database:  Supabase Pro ($25/mes)
────────────────────────────────
📊 TOTAL: $50-70 USD/mes
```
**Beneficios**:
- Mayor capacidad
- SLA garantizado
- Soporte prioritario
- Ideal para: empresas, alto tráfico

---

## 🔧 Configuración Paso a Paso

### PASO 1: Frontend en Vercel

```bash
# 1. Crea cuenta en vercel.com
# 2. Instala Vercel CLI
npm install -g vercel

# 3. En tu proyecto Angular
cd /Users/leidyuribemarcos/Trabajo/SIU/siu-inventario

# 4. Deploy
vercel

# 5. Sigue las instrucciones:
#    - Link to existing project? No
#    - Project name: siu-inventario
#    - Build command: npm run build
#    - Output directory: dist/siu-inventario
```

**Alternativa sin CLI**: Conecta tu repo de GitHub/GitLab en vercel.com y deploy automático.

---

### PASO 2: Backend en Render.com

```yaml
# render.yaml (crea este archivo en tu repo de backend)
services:
  - type: web
    name: siu-inventario-api
    env: node  # o python, go, java, etc.
    buildCommand: npm install
    startCommand: npm start
    plan: free  # o starter ($7/mes)
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: siu-db
          property: connectionString
      - key: NODE_ENV
        value: production

databases:
  - name: siu-db
    plan: free  # PostgreSQL gratis
```

**Pasos**:
1. Crea cuenta en render.com
2. Conecta tu repo de GitHub
3. Render detecta automáticamente el `render.yaml`
4. Deploy automático en cada push

---

### PASO 3: Base de Datos en Supabase

```bash
# 1. Crea cuenta en supabase.com
# 2. Crea nuevo proyecto "siu-inventario"
# 3. Copia las credenciales:
#    - URL de la API
#    - anon key (public)
#    - service_role key (privada, solo backend)
```

**Configuración en Backend**:
```javascript
// backend/config/database.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

**Configuración en Frontend (opcional - acceso directo)**:
```typescript
// src/app/services/supabase.service.ts
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://tu-proyecto.supabase.co',
  'tu-anon-key-publica'
)
```

---

## 🔄 Alternativas Avanzadas

### Opción AWS (más complejo, más escalable)
```
Frontend:  AWS S3 + CloudFront ($1-5/mes)
Backend:   AWS Lambda + API Gateway ($0-10/mes)
Database:  AWS RDS Free Tier ($0 primer año)
Total:     $5-15/mes
```
**Pros**: Infinitamente escalable, SLA empresarial
**Contras**: Más complejo de configurar, curva de aprendizaje

---

### Opción GCP (Google Cloud Platform)
```
Frontend:  Firebase Hosting (GRATIS)
Backend:   Cloud Run ($0-10/mes)
Database:  Firestore (GRATIS)
Total:     $0-10/mes
```
**Pros**: Muy generoso free tier
**Contras**: Vendor lock-in, menos flexible que AWS

---

### Opción Azure (si ya usas Microsoft)
```
Frontend:  Azure Static Web Apps (GRATIS)
Backend:   Azure Functions ($0-10/mes)
Database:  Azure SQL Free Tier ($0)
Total:     $0-10/mes
```
**Pros**: Integración con ecosistema Microsoft
**Contras**: Menos intuitivo que Vercel/Render

---

## 📝 Variables de Entorno

### Frontend (Angular)
```bash
# .env.production
VITE_API_URL=https://siu-inventario-api.onrender.com
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_KEY=tu-anon-key-publica
```

### Backend
```bash
# .env
DATABASE_URL=postgresql://user:pass@db.supabase.co:5432/postgres
PORT=3000
NODE_ENV=production
JWT_SECRET=tu-secret-key-segura
CORS_ORIGIN=https://siu-inventario.vercel.app
```

---

## ✅ Checklist de Deploy

### Frontend
- [ ] Build funciona localmente (`npm run build`)
- [ ] Variables de entorno configuradas
- [ ] Repo conectado a Vercel
- [ ] Custom domain (opcional)
- [ ] SSL configurado (automático en Vercel)

### Backend
- [ ] API funciona localmente
- [ ] Dockerfile o buildpack configurado
- [ ] Variables de entorno en Render
- [ ] Health check endpoint (`/health`)
- [ ] CORS configurado para el frontend

### Base de Datos
- [ ] Migraciones aplicadas
- [ ] Seeds de datos (si aplica)
- [ ] Backups automáticos habilitados
- [ ] Connection pooling configurado

---

## 🆘 Troubleshooting Común

### Frontend no se conecta al backend
```
❌ Error: CORS policy
✅ Solución: Configura CORS en backend:
   app.use(cors({ origin: 'https://tu-frontend.vercel.app' }))
```

### Backend se duerme (Render Free Tier)
```
❌ Problema: Primera request tarda 30 segundos
✅ Solución 1: Upgrade a $7/mes
✅ Solución 2: Ping service cada 14 min (cron job)
```

### Base de datos llena
```
❌ Supabase Free: 500MB límite
✅ Solución 1: Upgrade a Pro ($25/mes, 8GB)
✅ Solución 2: Limpiar datos antiguos
✅ Solución 3: Migrar a Railway/PlanetScale
```

---

## 🎯 Conclusión

**Para empezar (MVP/Desarrollo)**:
- Frontend: Vercel (GRATIS)
- Backend: Render.com Free (GRATIS)
- Database: Supabase (GRATIS)
- **Total: $0/mes**

**Para producción (Recomendado)**:
- Frontend: Vercel (GRATIS)
- Backend: Render.com Starter ($7/mes)
- Database: Supabase (GRATIS)
- **Total: $7/mes**

---

## 📚 Recursos

- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Angular Deployment Guide](https://angular.dev/tools/cli/deployment)

---

¿Necesitas ayuda con algún paso específico? ¡Pregúntame!
