# Arquitectura
Interfaz (app.js) -> núcleo puro (core/) + adaptadores (providers/). Sin frameworks ni servidor propio.
Mapa: MapLibre + OpenFreeMap. Búsqueda: Photon. Rutas: OSRM (demo). Voz: Web Speech. Datos: OpenStreetMap.
## Etapas
1. v0.1: mapa, ubicación, búsqueda, rutas, bienvenida, voz (esta entrega).
2. Prueba en calle en Uruguay; corregir guía y recálculo.
3. Semáforos, cruces y límites desde OSM, mostrando "sin dato" cuando falte.
4. Reportes con Supabase: confirmaciones, caducidad, antigüedad, RLS y límite de abuso.
5. Radares solo desde fuentes verificables y con fecha.
6. Antes de abrir al público: motor de rutas y búsqueda propios o con permiso de uso.
## Privacidad
No se guarda el historial. La búsqueda envía texto y posición a Photon; la ruta envía origen y destino a OSRM; el proveedor de mapas recibe las zonas vistas.
