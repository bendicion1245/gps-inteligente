# GPS Inteligente v0.2

## Ejecutar
Node 22: `npm test` y `npm run build`. Publica el contenido de `dist/` en HTTPS (GitHub Pages).

## Probar en Android
1. Sube los archivos de `dist/` a un repositorio y activa Pages.
2. Abre la dirección en Chrome, permite la ubicación y toca menú → Instalar app.
3. Busca un destino, elige ruta y comienza. Mantén la pantalla encendida y la app visible.
4. Prueba desviarte, cortar datos y cambiar la voz. Que lo mire un acompañante, no quien conduce.

## Problemas de la v0.1 y correcciones
- Distancia al giro mal calculada (podía quedar en 0): ahora se mide sobre la ruta desde la posición proyectada.
- Podía saltarse el próximo giro en el tramo previo: corregido.
- En cruces o lazos podía saltar a otro tramo: se busca primero cerca del avance anterior.
- Sin conexión dejaba de guiar: ahora sigue la ruta cargada.
- Una respuesta atrasada podía pisar la ruta nueva: se descarta.
- La voz cortaba el saludo: solo interrumpen los avisos urgentes.

## Implementado
Mapa claro/oscuro orientado al rumbo, búsqueda, rutas alternativas, próximo giro, distancia y tiempo restantes, desvío y recálculo (mínimo 20 s entre intentos), señal débil o perdida, llegada, voz en español, km o millas, caché de la app.

## Pendiente
Datos de semáforos, velocidad, radares, escuelas, accidentes, obras, cortes y clima (no hay fuente conectada; solo existe la clasificación en `src/core/alertas.js`). Otros idiomas, normas por país y formatos de direcciones. Mapas sin conexión.

## Pruebas
10 pruebas automáticas (`npm test`) y un arranque simulado del código compilado. No se probó en navegador, teléfono ni en la calle.

## Servicios externos (gratuitos, sin clave, sin garantía)
OpenFreeMap (mapa), Photon (búsqueda), OSRM demo (rutas), jsDelivr (MapLibre). Los de demostración no sirven para uso masivo.

## Límites
No funciona con la pantalla apagada ni garantiza segundo plano. Lista para pruebas controladas, no para confiar en ella como único GPS.

## Conductor y protección (ampliación)
Implementado: nombre por voz o texto (guardado en el teléfono, editable), barras de estado según eventos reales de voz, tiempo al volante, pausas (15 min sin moverse), recordatorio configurable con pregunta de estado, registro local de hasta 100 alertas, búsqueda de estaciones y áreas de descanso (Overpass/OpenStreetMap, 15 km). La pregunta del nombre requiere tocar "Presentarte": el navegador no deja hablar solo.

**Experimental:** cámara con MediaPipe (ojos cerrados, parpadeos largos, inclinación de cabeza). No está validada ni garantiza evitar accidentes. Falla con lentes, poca luz o mala posición; mirar hacia abajo puede contar como inclinación. La cabeza sola no genera alerta. Activar con el auto detenido y mirando al frente (calibra la postura).

Límites: se apaga al salir de la app o con la pantalla apagada. Para vigilancia continua hace falta una app Android nativa. El video no se guarda ni se envía; el detector se descarga de jsDelivr y Google (necesita internet). El reconocimiento de voz de Chrome puede enviar audio a Google. El tiempo se cuenta solo con un viaje activo y la app visible. No hay conversación libre ni se responde por voz a las preguntas de estado.

Pruebas: datos simulados. Cámara, micrófono, Overpass y compatibilidad Android sin probar en un dispositivo real.
