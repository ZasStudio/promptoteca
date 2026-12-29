# Promptoteca 🎬

[English](README.en.md)

**La biblioteca abierta de prompts y skills de IA para diseñadores y creativos, en español.**

Fragmentos de prompt probados (estilos, planos de cámara, iluminación) y skills de Claude que convierten una idea o un brief de cliente en prompts de imagen y video de nivel publicitario: para Nano Banana, GPT Image, Seedance, Kling, Veo y cualquier motor que venga.

Hecha por creativos latinoamericanos, para creativos latinoamericanos. **Cualquiera puede aportar, no necesitas saber programar.**

---

## ¿Qué hay aquí?

```
promptoteca/
├── skills/                  ← Skills de Claude listas para instalar
│   ├── prompt-imagen/       ← Idea o referencia → prompt de imagen profesional
│   ├── prompt-video/        ← Idea → prompt de video con lenguaje de cámara
│   ├── revision-anti-ia/    ← Revisa un prompt o imagen y quita el "look IA"
│   └── brief-a-campana/     ← Brief de cliente → set de prompts consistentes
├── biblioteca/              ← Fragmentos reutilizables (aquí aporta la comunidad)
│   ├── estilos/             ← Looks visuales: editorial, documental, neón...
│   ├── planos/              ← Tipos de plano y ángulo de cámara
│   ├── iluminacion/         ← Esquemas de luz
│   └── INDICE.md            ← Índice generado automáticamente
├── plantillas/              ← Plantilla para crear una entrada nueva
└── scripts/validar.mjs      ← Revisa que cada aporte tenga el formato correcto
```

## Cómo usarla

### Opción A: copiar y pegar (sin instalar nada)
Abre cualquier archivo de [`biblioteca/`](biblioteca/INDICE.md), copia el bloque **Fragmento de prompt** y combínalo con tu sujeto.

Ejemplo, combinando tres entradas:

> *[Sujeto]* a bottle of cold-brew coffee on a wet concrete ledge **+** *(plano/contrapicado-heroico)* low-angle hero shot, 35mm lens, camera at ground level **+** *(iluminacion/contraluz-borde)* strong rim light from behind, dark negative fill **+** *(estilos/comercial-premium)* high-end commercial finish, controlled reflections, crisp product edges

### Opción B: skills de Claude
Las skills le enseñan a Claude a construir los prompts por ti.

- **Claude Code:** copia la carpeta de la skill a `~/.claude/skills/` (o a `.claude/skills/` de tu proyecto).
  ```bash
  git clone https://github.com/ZasStudio/promptoteca.git
  cp -r promptoteca/skills/* ~/.claude/skills/
  ```
- **Claude (web/escritorio):** comprime la carpeta de la skill en un `.zip` y súbela como skill personalizada.

Luego solo pide: *"Hazme un prompt de imagen para una botella de pisco en un bar de Barranco al atardecer"*.

## 🙌 Aporta (5 minutos, sin programar)

La biblioteca crece con aportes de la comunidad. Lo más fácil:

1. Copia [`plantillas/entrada.md`](plantillas/entrada.md).
2. Llénala con un estilo, plano o luz que domines y que hayas probado.
3. Abre un Pull Request.

Guía completa en **[CONTRIBUTING.md](CONTRIBUTING.md)**. ¿Primera vez en GitHub? Busca los issues con la etiqueta [`good first issue`](https://github.com/ZasStudio/promptoteca/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22): están pensados para ti.

## Principios

- **Probado, no inventado.** Cada fragmento debe haberse usado en al menos un motor real.
- **Técnica, no imitación.** Describimos *cómo se ve* (luz, lente, color, composición), no "al estilo de [artista vivo]".
- **Prompts en inglés, explicaciones en español.** Los motores rinden mejor en inglés; la comunidad aprende en español.
- **Sin imágenes sin derechos.** Solo subimos ejemplos que generaste tú o que tienen licencia libre.

## Licencia

[MIT](LICENSE): úsala en proyectos personales y comerciales, con clientes, en clases. Solo mantén el aviso de licencia.

---

Iniciada por [ZAS Studio](https://github.com/ZasStudio) desde Lima, Perú 🇵🇪
