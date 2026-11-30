---
name: revision-anti-ia
description: Revisa un prompt o una imagen/video generados con IA y detecta lo que delata el "look IA" (piel plástica, luz imposible, simetría perfecta, texto deforme), y propone correcciones concretas. Úsala cuando digan "se ve muy IA", "se ve falso", "quiero que parezca foto real", o pidan revisar un prompt o resultado antes de entregarlo a un cliente.
---

# Revisión anti-IA

Objetivo: que el resultado pase por fotografía o filmación real ante un cliente exigente.

## 1. Qué revisar

Si te dan una **imagen o frame**, obsérvalo y recorre la lista. Si te dan un **prompt**, busca las causas en el texto.

| Señal de IA | Causa típica en el prompt | Corrección |
|---|---|---|
| Piel de plástico, poros ausentes | `flawless, perfect skin, beautiful` | `natural skin texture, visible pores, subtle imperfections` |
| Luz sin fuente lógica, todo iluminado | Sin fuente definida o demasiadas luces | Una fuente principal con dirección: `single window light from left` |
| Fondo genérico y difuso | Entorno descrito con adjetivos | 2-3 objetos concretos del lugar |
| Simetría y orden perfectos | `perfect composition, centered` | `slightly off-center, candid framing` |
| Colores saturados "de póster" | `vibrant, vivid, colorful` | Paleta concreta y limitada + gradación |
| Nitidez total, sin profundidad | Sin lente ni apertura | `50mm, f/1.8, shallow depth of field` |
| Exceso de brillo y "glow" | `cinematic, epic, dramatic` como relleno | Describir la luz real que crea el drama |
| Texto deforme | Texto largo o sin comillas | Texto corto, entre comillas, o añadirlo en postproducción |
| Manos y dedos extraños | Manos en primer plano sin necesidad | Reencuadrar o dar a las manos una acción simple |
| Materiales que no pesan | Sin descripción física | Peso, arrugas, condensación, desgaste |

Si el repositorio Promptoteca está disponible, revisa también las secciones **Evita** de las entradas de `../../biblioteca/` relacionadas.

## 2. Diagnóstico

Asigna una nota de realismo del 1 al 10 y lista los problemas **ordenados por impacto**: primero lo que más delata.

## 3. Entrega

1. **Nota y diagnóstico**: 3-6 viñetas, de más a menos grave.
2. **Prompt corregido** en inglés, en bloque de código, cambiando solo lo necesario.
3. **Arreglos en postproducción** si el problema no se resuelve con prompt: grano, aberración cromática leve, retoque de manos o texto.

Sé honesto: si el resultado ya es bueno, dilo y no inventes problemas.
