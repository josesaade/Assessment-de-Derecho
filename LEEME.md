# Caso Revivir · cómo montarlo

## 1. Supabase (una sola vez)
En el proyecto "clases": SQL Editor → pega todo `supabase.sql` → Run.
Crea solo la tabla `revivir_respuestas`; no toca tus otras tablas.

## 2. GitHub
Sube a la raíz del repositorio TODOS estos archivos:
- index.html (celular de los asistentes)
- proyector.html (lo que tú proyectas: QR, analítica y video)
- caso.js (historia y preguntas)
- config.js (conexión a Supabase)
- preinscrito.png, preinscrita.png, padre.png, madre.png
- video.mp4 (opcional, menos de 100 MB)

## 3. Netlify
Add new site → Import from GitHub → elige el repositorio → Deploy.

## 4. El día de la exposición
Proyecta: https://TU-SITIO.netlify.app/proyector.html?s=nombre-del-grupo
- El QR se genera solo y manda a los asistentes a esa misma sesión.
- Cambia `s=` por cada grupo o fecha (ej. s=preinscritos-ene) para que no se mezclen.
- Botón ANALÍTICA: se actualiza sola cada 4 segundos.
- Para ensayar sin público: añade &demo al enlace (datos de ejemplo, no se guardan).

## 5. Ver o descargar las respuestas
Supabase → Table Editor → revivir_respuestas → Export to CSV.
p1…p6 guardan la opción elegida (0 = primera, 1 = segunda, 2 = tercera); j1…j6 las justificaciones.
