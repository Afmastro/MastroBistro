# MastroBistro - Frontend React + Backend FastAPI

## Descripción
Aplicación web para gestión de restaurante con React (TypeScript), Zustand, React Router, Axios en el frontend y FastAPI + SQLAlchemy en el backend.

---

## Requisitos
- **Node.js** v18+ (para npm)
- **Python** 3.9+ (para FastAPI)
- **uvicorn** (instalado con requirements.txt)

---

## Instalación

### 1. Backend
```bash
cd backend
pip install -r requirements.txt
```

### 2. Frontend
```bash
cd frontend/react-app
npm install
```

---

## Ejecución

### Opción A: Script automático (Windows PowerShell)
```powershell
.\start-servers.ps1
```
Este script:
1. Inicia Backend (Uvicorn en puerto 8000)
2. Compila Frontend (`npm run build`)
3. Inicia Frontend (HTTP Server en puerto 5173)

### Opción B: Manual (en terminales separadas)

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend/react-app
npm run build    # Compilar una sola vez
cd dist
python -m http.server 5173
```

---

## Acceso a la aplicación
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Docs API**: http://localhost:8000/docs

---

## Páginas disponibles
| URL | Descripción |
|-----|-------------|
| `/` | Dashboard principal |
| `/menu` | Listado de productos |
| `/cart` | Carrito de compras |
| `/mesas` | Gestión de mesas |
| `/reservas` | Registro de reservas |
| `/pedidos` | Búsqueda de pedidos por mesa |
| `/stock` | Información de stock |
| `/salon` | Vista de salón |
| `/login` | Registro de usuario |
| `/admin` | Panel de administrador |

---

## Arquitectura

### Frontend (React + TypeScript)
```
frontend/react-app/
├── src/
│   ├── models/          # Interfaces TypeScript
│   ├── services/        # Llamadas API (axios)
│   ├── controllers/      # Lógica de negocio
│   ├── views/           # Componentes de páginas
│   ├── components/      # Componentes reutilizables
│   ├── context/         # UserContext (auth)
│   ├── store/           # Zustand (carrito, productos, etc)
│   ├── styles/          # CSS personalizado
│   └── config.ts        # Configuración (API_URL)
├── public/              # Assets estáticos
├── vite.config.ts       # Configuración Vite
├── tsconfig.json        # Configuración TypeScript
└── package.json
```

### Backend (FastAPI)
```
backend/
├── main.py              # Aplicación principal
├── api/                 # Routers/endpoints
│   ├── mesas.py
│   ├── productos.py
│   ├── pedidos.py
│   ├── users.py
│   └── turnos.py
├── models/              # Modelos SQLAlchemy
├── db/                  # Configuración base de datos
├── core/                # Seguridad y utilidades
└── requirements.txt
```

---

## desarrollo

### Modificar Frontend
1. Edita los archivos en `frontend/react-app/src/`
2. Ejecuta `npm run build` en `frontend/react-app/`
3. Recarga el navegador (http://localhost:5173)

### Modificar Backend
1. Edita archivos en `backend/`
2. Uvicorn con `--reload` reiniciará automáticamente
3. Recarga el navegador o vuelve a llamar la API

### Agregar endpoints API
1. Crea un nuevo archivo en `backend/api/` o edita uno existente
2. Importa el router en `backend/main.py`
3. Llama al endpoint desde el frontend usando `axios` en `frontend/react-app/src/services/`

---

## Variables de entorno

### Frontend
Crea `frontend/react-app/.env`:
```
VITE_API_URL=http://localhost:8000
```

### Backend
Configurar en `backend/` según necesidades (db, seguridad, etc)

---

## Funcionalidades principales

### Carrito de compras
- Agregar/quitar productos
- Ver total del carrito
- Enviar pedido a una mesa específica

### Gestión de mesas
- Listar mesas
- Iniciar mesa (marcar como ocupada)
- Marcar mesa como libre

### Reservas
- Crear reserva para futura fecha
- Listar reservas existentes

### Autenticación
- Registro de usuarios
- Login simplificado (sin bearer tokens aún)

---

## Notas técnicas

- **No hay Tailwind**: Se usa CSS personalizado con clases similares a Tailwind para evitar conflictos de dependencias
- **Build estático**: El frontend se compila a `dist/` y se sirve como HTML estático
- **CORS habilitado**: El backend permite requests desde cualquier origen (`allow_origins=["*"]`)
- **Zustand**: Estado global para carrito y datos de la aplicación
- **React Context**: Manejo de estado de usuario

---

## Troubleshooting

### "Puertos en uso"
```powershell
# Liberar puerto 8000
Stop-Process -Name python -Force
Stop-Process -Name node -Force
```

### "Cannot GET /path"
Recuerda que necesitas ejecutar `npm run build` después de modificar el frontend.

### API retorna 404
Verifica que los routers estén importados en `backend/main.py` y que Uvicorn esté corriendo con `--reload`.

---

## Stack tecnológico
- **Frontend**: React 18, TypeScript, Vite, React Router, Zustand, Axios
- **Backend**: FastAPI, SQLAlchemy, Uvicorn, Pydantic
- **Base de datos**: SQLite (configurable en `backend/db/database.py`)
- **Estilos**: CSS personalizado (sin framework)

---

¡A programar! 🚀
