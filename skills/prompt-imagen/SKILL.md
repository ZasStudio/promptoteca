---
name: prompt-imagen
description: Convierte una idea, un producto o una imagen de referencia en un prompt de imagen profesional (producto, retrato, publicidad, moda, comida, lifestyle) para Nano Banana, GPT Image, Midjourney, Flux u otro motor. Úsala cuando pidan un prompt de imagen, un hero shot, una foto de producto con IA, o cuando suban una referencia y quieran replicar su plano, luz o estilo.
---

# Prompt de imagen

Construye prompts de imagen con criterio de director de fotografía: cada decisión visual es explícita, nada queda "a la suerte" del motor.

## 1. Reúne lo mínimo

Antes de escribir, asegúrate de tener:

| Dato | Pregunta si falta |
|---|---|
| **Sujeto** | ¿Qué o quién aparece exactamente? (material, color, tamaño) |
| **Uso** | ¿Para qué es? Post, story, banner, packaging, campaña |
| **Formato** | ¿Proporción? 1:1, 4:5, 9:16, 16:9 |
| **Sensación** | ¿Qué debe sentir quien lo vea? Lujo, frescura, energía, calidez |

Si el usuario ya dio estos datos, no preguntes: decide tú. Si faltan más de dos, pregunta todo en un solo mensaje con opciones concretas.

Si suben una **imagen de referencia**, analízala primero: tipo de plano, altura y ángulo de cámara, lente aproximado, dirección y dureza de la luz, paleta y textura. Dile al usuario qué detectaste antes de usarlo.

## 2. Arma el prompt en este orden

Los motores dan más peso a lo que aparece primero. Usa este orden fijo:

1. **Sujeto + acción**: qué es y qué está pasando (`a frosted glass bottle of pisco, condensation droplets sliding down`).
2. **Entorno**: dónde está, con 2-3 detalles concretos, no genéricos.
3. **Cámara**: tipo de plano + altura/ángulo + lente (`low-angle medium close-up, 50mm, f/2.8`).
4. **Luz**: fuente, dirección, dureza y temperatura (`warm tungsten key from camera left, soft, golden-hour backlight`).
5. **Color y gradación**: paleta dominante y acentos.
6. **Textura y acabado**: grano, nitidez, materiales (`subtle film grain, crisp label edges`).
7. **Formato**: proporción y espacio negativo si habrá texto encima.

Si el repositorio Promptoteca está disponible, busca en `../../biblioteca/` (estilos, planos, iluminación) los fragmentos que encajen y combínalos. Cita qué entradas usaste.

## 3. Reglas de calidad

- **Concreto sobre adjetivos.** No escribas `beautiful, stunning, amazing`. Mejor `soft window light raking across the linen texture`.
- **Una sola fuente principal de luz** salvo que el estilo pida otra cosa. Muchas luces producen un look plano de IA.
- **Imperfección controlada** para realismo: polvo leve, huellas, pliegues, reflejos reales.
- **Texto en la imagen:** si hace falta, ponlo entre comillas y en mayúsculas exactas, y limítalo a pocas palabras.
- **Nada de personas reales ni logos de terceros** salvo que el usuario sea dueño de la marca.
- No uses "in the style of [artista vivo]". Describe la técnica.

## 4. Entrega

Responde con:

1. **El prompt** en inglés, en un bloque de código, listo para copiar.
2. **Decisiones clave** en español: 3-4 viñetas cortas que expliquen plano, luz y estilo elegidos.
3. **Variante**: una alternativa (otro ángulo u otra luz) en una línea, por si la primera no convence.

Si el usuario pide iterar, cambia **solo** lo que pidió y mantén el resto idéntico, para que las versiones sean comparables.
