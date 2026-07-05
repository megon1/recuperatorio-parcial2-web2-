# Recuperatorio Parcial 2 - Programación Web 2

Plataforma para la Secretaría de Deportes y Turismo: gestión de **Clubes/Polideportivos** y **Eventos Deportivos**.

## Estructura

```
recuperatorio/
├── api/    -> Backend Express + Sequelize (MySQL)
└── app/    -> Frontend React + Vite + Axios
```

## Backend (api/)

1. Instalar dependencias:
   ```bash
   cd api
   npm install
   ```
2. Crear la base de datos en MySQL (vacía, Sequelize crea las tablas):
   ```sql
   CREATE DATABASE gestion_deportes;
   ```
3. Copiar `.env.example` a `.env` y completar tus credenciales de MySQL:
   ```bash
   cp .env.example .env
   ```
4. Levantar el servidor:
   ```bash
   npm run dev
   ```
   La API queda en `http://localhost:3000`.

### Endpoints

| Método | Ruta               | Descripción                          |
|--------|---------------------|---------------------------------------|
| GET    | /api/clubes         | Lista completa de clubes              |
| GET    | /api/clubes/:id     | Detalle de un club (404 si no existe) |
| GET    | /api/eventos        | Lista completa de eventos             |
| GET    | /api/eventos/:id    | Detalle de un evento (404 si no existe)|

### Datos de prueba (opcional)

Podés insertar registros de prueba con este script SQL una vez que el servidor haya creado las tablas:

```sql
INSERT INTO clubes (nombre, direccion, telefonoContacto, capacidadSocios, disciplinaPrincipal, urlImagenLogo, historiaResumida)
VALUES
('Club Atlético Calamuchita', 'Av. San Martín 450', '3546-123456', 800, 'Fútbol',
 'https://picsum.photos/seed/club1/400/300', 'Fundado en 1950, referente del fútbol regional.'),
('Polideportivo Municipal', 'Ruta Provincial 5 km 3', '3546-654321', 1200, 'Natación',
 'https://picsum.photos/seed/club2/400/300', 'Cuenta con pileta climatizada y gimnasio.');

INSERT INTO eventos (titulo, encargadoOrganizacion, fechaCelebracion, costoInscripcion, lugarSede, urlImagenBanner, reglamentoOpcional)
VALUES
('Maratón de Otoño', 'Secretaría de Deportes', '2026-08-15', 2500.00, 'Plaza Central',
 'https://picsum.photos/seed/evento1/600/300', 'Categorías 5k y 10k, apto para todas las edades.'),
('Torneo Intermunicipal de Vóley', 'Federación Departamental de Vóley', '2026-09-10', 1800.00, 'Polideportivo Municipal',
 'https://picsum.photos/seed/evento2/600/300', NULL);
```

## Frontend (app/)

1. Instalar dependencias:
   ```bash
   cd app
   npm install
   ```
2. Levantar la app:
   ```bash
   npm run dev
   ```
   Por defecto queda en `http://localhost:5173` y consume la API en `http://localhost:3000/api` (configurado en `src/api/axiosConfig.js`).

## Funcionalidad implementada

- **Backend**: modelos `Club` y `Evento` independientes (sin relaciones), controladores y rutas para listar y obtener detalle por id, con manejo de error 404 cuando el id no existe.
- **Frontend**: dos secciones independientes (Clubes y Eventos), cada una con lista clickeable + ficha técnica del elemento seleccionado, mostrando imagen (logo/banner). Se contemplan estados de carga, lista vacía y error de comunicación en ambas secciones, tanto para la carga inicial como para la consulta de detalle.
