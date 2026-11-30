---
nombre: Contraluz de borde (rim light)
tipo: iluminacion
descripcion: Luz desde atrás que dibuja el contorno del sujeto y lo separa de un fondo oscuro.
etiquetas: [producto, retrato, deporte]
probado_en: [Nano Banana Pro]
autor: "@zas-studio"
---

## Cuándo usarlo
Para siluetas dramáticas, botellas y vidrio (dibuja el contorno), deportistas y personajes con presencia.

![Ejemplo generado con este fragmento](img/contraluz-borde.webp)

## Fragmento de prompt
```
backlit by a single hard light placed directly behind the subject, bright glowing outline along hair, shoulders and arms, background falling off to near-black, front of the subject mostly in shadow with only faint fill, high contrast silhouette
```

## Evita
- `bright background`: el borde se pierde.
- `soft even lighting` en el mismo prompt: se cancelan.
- Decir solo `rim light`: en pruebas el motor lo ignoró y puso luz de ventana lateral. Hay que decir que la fuente está **detrás** del sujeto.
- Si el foco aparece dentro del cuadro, añade `light source hidden behind the subject, out of frame`.
- `high contrast silhouette` puede empujar a blanco y negro; si quieres color, añade la paleta.

## Combina bien con
- `planos/contrapicado-heroico`
- `estilos/neon-nocturno`
