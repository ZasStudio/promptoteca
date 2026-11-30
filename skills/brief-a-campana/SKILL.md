---
name: brief-a-campana
description: Convierte el brief de un cliente (marca, producto, público, objetivo) en un set de prompts de imagen y video consistentes entre sí para una campaña completa, con la misma luz, paleta y personajes en todas las piezas. Úsala cuando pidan una campaña, un set de posts, un lanzamiento de producto, piezas para redes de una marca, o varios prompts que deban verse como una misma sesión de fotos.
---

# Brief a campaña

Una campaña falla cuando cada pieza parece de una marca distinta. Esta skill fija primero un **ADN visual** y luego deriva cada prompt de él.

## 1. Extrae el brief

Si falta algo, pregúntalo en un solo mensaje:

- **Marca y producto**: qué se vende y cómo es físicamente.
- **Público**: quién compra, dónde vive, qué le importa.
- **Objetivo**: lanzamiento, ventas, branding, fecha especial.
- **Canales y formatos**: feed 4:5, stories 9:16, banner 16:9, video.
- **Cantidad de piezas.**
- **Restricciones**: colores de marca, lo que el cliente no quiere.

## 2. Define el ADN visual

Antes de cualquier prompt, escribe un bloque fijo que se repetirá **idéntico** en todas las piezas:

```
ADN VISUAL
- Paleta: (3 colores + 1 acento)
- Luz: (fuente, dirección, temperatura)
- Lente y textura: (focal habitual, grano, nitidez)
- Ambiente: (lugar o mundo de la campaña)
- Personaje(s): (descripción física fija si hay personas)
- Bloque de estilo (EN): "<25-40 palabras que se pegan al final de cada prompt>"
```

Muéstraselo al usuario y pide su aprobación antes de seguir. Cambiar el ADN a mitad de campaña obliga a rehacer todo.

Si el repositorio Promptoteca está disponible, arma el bloque de estilo combinando entradas de `../../biblioteca/estilos/` e `../../biblioteca/iluminacion/`.

## 3. Planifica las piezas

Varía **plano y momento**, nunca el ADN. Una buena mezcla para 6 piezas:

1. Hero de producto (plano protagonista).
2. Detalle de textura o ingrediente (macro).
3. Producto en uso (lifestyle).
4. Contexto o lugar (plano general).
5. Pieza con espacio para texto (oferta o CTA).
6. Video corto (5-10 s) con un solo movimiento de cámara.

## 4. Entrega

Una tabla resumen:

| # | Pieza | Formato | Plano | Objetivo |
|---|---|---|---|---|

Después, cada prompt en su propio bloque de código, en inglés, terminando siempre con el **bloque de estilo** del ADN.

Cierra con 2-3 notas de producción: qué generar primero para validar el look, qué pieza requiere retoque y dónde va el texto de la marca.

## Reglas

- Si hay personajes recurrentes, usa **imagen de referencia** del mismo personaje en todas las piezas cuando el motor lo permita, y descríbelo con las mismas palabras.
- Nunca inventes logos ni uses marcas de terceros.
- Si el cliente es peruano o latinoamericano, ubica la campaña en lugares y luz locales reales, no genéricos.
