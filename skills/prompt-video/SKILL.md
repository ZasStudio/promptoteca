---
name: prompt-video
description: Escribe prompts de video con IA (Seedance, Kling, Veo, Runway, Hailuo) usando lenguaje de cámara real: tipo de plano, movimiento, velocidad, ritmo y secuencias de varios planos. Úsala cuando pidan un prompt de video, un reel o anuncio con IA, animar una imagen (image-to-video), o describir movimientos como dolly, drone, FPV, handheld o slow motion.
---

# Prompt de video

En video el prompt describe **lo que cambia en el tiempo**. Una imagen bonita que no se mueve con intención es un mal video.

## 1. Define el tipo de pieza

- **Text-to-video:** se describe todo.
- **Image-to-video:** la imagen ya define sujeto, luz y estilo. **No los vuelvas a describir**; describe solo movimiento de cámara, acción y ambiente. Repetir la descripción suele romper la consistencia.
- **Multi-plano:** secuencia de 2-4 planos en un clip (si el motor lo soporta).

Pregunta duración (5 s, 10 s), formato (9:16, 16:9) y motor si no lo sabes, porque cambia el estilo del prompt.

## 2. Estructura por plano

```
[Cámara: plano + movimiento + velocidad] [Sujeto + acción física concreta] [Entorno + elementos en movimiento] [Luz y atmósfera] [Ritmo / estilo]
```

Ejemplo:
```
Slow dolly-in at eye level on a barber's hands sharpening a straight razor, sparks of light catching the blade; steam drifting through a dim vintage barbershop; warm tungsten practicals, deep shadows; deliberate, ceremonial pacing, 24fps cinematic motion blur.
```

## 3. Vocabulario de cámara

| Movimiento | Úsalo para | Palabras clave |
|---|---|---|
| Dolly in / out | Revelar o intimidar / aislar | `slow dolly-in`, `pull back reveal` |
| Travelling lateral | Acompañar acción | `lateral tracking shot`, `trucking left` |
| Orbit | Lucir un producto | `slow 180° orbit around` |
| Crane / jib | Grandeza, apertura | `crane up revealing` |
| Handheld | Realismo, urgencia | `handheld, subtle natural shake` |
| Drone | Escala, ubicación | `aerial drone flyover`, `top-down drone` |
| FPV | Energía, deporte | `FPV drone diving through` |
| Estático | Calma, foco en la acción | `locked-off static shot` |
| Rack focus | Cambiar la atención | `rack focus from foreground to` |

**Velocidad:** indícala siempre (`slow`, `steady`, `fast whip`). Sin velocidad el motor elige al azar.
**Slow motion:** `slow motion, 120fps feel` funciona mejor en acciones breves (líquidos, pelo, polvo, chispas).

## 4. Reglas

- **Un movimiento de cámara por plano.** Combinar `dolly + orbit + crane` produce caos.
- **Acciones físicas simples y concretas.** `pours the coffee` en lugar de `enjoys the morning`.
- **Física creíble:** menciona peso, inercia, viento y materiales.
- **Manos, texto y rostros en primer plano** son puntos débiles: si no son clave, encuádralos lejos o en movimiento.
- **Multi-plano:** numera los planos (`Shot 1:`, `Shot 2:`) y mantén personaje, vestuario y luz idénticos entre ellos.
- Nada de personas reales identificables sin su permiso.

## 5. Entrega

1. **Prompt** en inglés, en bloque de código.
2. **Ficha** en español: duración, formato, movimiento elegido y por qué.
3. **Prompt negativo** si el motor lo admite (`morphing, extra fingers, flicker, warped text`).
4. **Siguiente plano sugerido** si la pieza es parte de un anuncio.
