# Cómo aportar a Promptoteca

¡Gracias por sumarte! Esta guía está pensada para diseñadores, editores y creativos, **no necesitas saber programar**.

## Tipos de aporte

| Aporte | Dificultad | Dónde |
|---|---|---|
| Nueva entrada (estilo, plano o luz) | ⭐ Fácil | `biblioteca/` |
| Mejorar una entrada (mejor fragmento, nuevo "Evita") | ⭐ Fácil | `biblioteca/` |
| Corregir errores o traducciones | ⭐ Fácil | cualquier archivo |
| Reportar un fragmento que no funciona en un motor | ⭐ Fácil | Issue |
| Mejorar una skill | ⭐⭐ Media | `skills/` |
| Proponer una skill nueva | ⭐⭐⭐ Avanzada | Issue primero |

## Crear una entrada nueva, paso a paso

### Desde el navegador (sin instalar nada)
1. Entra a la carpeta correcta: `biblioteca/estilos/`, `biblioteca/planos/` o `biblioteca/iluminacion/`.
2. Pulsa **Add file → Create new file**.
3. Ponle un nombre en minúsculas con guiones: `luz-de-ventana-lateral.md`.
4. Pega el contenido de [`plantillas/entrada.md`](plantillas/entrada.md) y llénalo.
5. Abajo, elige **Create a new branch** y pulsa **Propose new file**. GitHub abrirá el Pull Request por ti.

### Desde tu computadora
```bash
git clone https://github.com/ZasStudio/promptoteca.git
cd promptoteca
cp plantillas/entrada.md biblioteca/estilos/mi-estilo.md
# edita el archivo
node scripts/validar.mjs      # revisa el formato (requiere Node 18+)
git checkout -b estilo/mi-estilo
git add . && git commit -m "Añade estilo: mi estilo"
git push origin estilo/mi-estilo
```

## Reglas de una buena entrada

1. **Probada.** Indica en qué motor la probaste (`probado_en`). Si no la probaste, no la subas.
2. **Fragmento en inglés, corto y modular.** Entre 15 y 60 palabras. Tiene que poder combinarse con cualquier sujeto, así que no incluyas el sujeto.
3. **Describe técnica, no nombres.** ✅ *"symmetrical framing, pastel palette, flat frontal light"*. ❌ *"in the style of [director]"*.
4. **Incluye "Evita".** Lo que rompe el look es tan útil como lo que lo crea.
5. **Una idea por archivo.** Si tu estilo tiene dos variantes muy distintas, haz dos archivos.
6. **No dupliques.** Revisa [`biblioteca/INDICE.md`](biblioteca/INDICE.md) antes. Si ya existe, mejora esa entrada.

## Imágenes de ejemplo (opcional)

- Solo imágenes **generadas por ti** o con licencia libre (CC0, CC BY). Nada de capturas de películas, campañas de marcas ni fotos de terceros.
- Sin personas reales identificables ni logos de marcas.
- Formato `.webp` o `.jpg`, máximo 300 KB, en `biblioteca/<tipo>/img/` con el mismo nombre que la entrada.

## El validador

Cada Pull Request pasa por `scripts/validar.mjs` automáticamente. Si falla, el mensaje te dice exactamente qué corregir (por ejemplo: *"falta la sección ## Evita"*). Puedes correrlo tú antes con `node scripts/validar.mjs`.

## Revisión

- Un maintainer revisa cada PR, normalmente en menos de una semana.
- Podemos sugerir cambios. Es parte del proceso, no un rechazo.
- Al fusionarse, apareces automáticamente en los contribuidores del repo.

## Código de conducta

Al participar aceptas nuestro [Código de Conducta](CODE_OF_CONDUCT.md). En corto: respeto, crítica al trabajo y no a la persona, y cero tolerancia al acoso.
