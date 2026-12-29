# Promptoteca 🎬

[Español](README.md)

**An open library of AI prompts and skills for Spanish-speaking designers and creatives.**

Explore tested prompt fragments for visual styles, camera shots and lighting. The Claude skills turn an idea or a client brief into image and video prompts for advertising, whether you use Nano Banana, GPT Image, Seedance, Kling, Veo or another tool.

Made by Latin American creatives for Latin American creatives. **Anyone can contribute. No coding required.**

---

## What's here?

```
promptoteca/
├── skills/                  ← Ready-to-install Claude skills
│   ├── prompt-imagen/       ← Idea or reference → professional image prompt
│   ├── prompt-video/        ← Idea → video prompt with camera directions
│   ├── revision-anti-ia/    ← Review a prompt or image and remove the “AI look”
│   └── brief-a-campana/     ← Client brief → consistent set of prompts
├── biblioteca/              ← Reusable fragments contributed by the community
│   ├── estilos/             ← Visual styles: editorial, documentary, neon…
│   ├── planos/              ← Shot types and camera angles
│   ├── iluminacion/         ← Lighting setups
│   └── INDICE.md            ← Automatically generated index
├── plantillas/              ← Template for a new entry
└── scripts/validar.mjs      ← Checks the format of each contribution
```

## How to use it

### Option A: Copy and paste (no installation)

Open any entry in [`biblioteca/`](biblioteca/INDICE.md), copy the **Fragmento de prompt** block and combine it with your subject.

Here is an example using three entries:

> *[Subject]* a bottle of cold-brew coffee on a wet concrete ledge **+** *(plano/contrapicado-heroico)* low-angle hero shot, 35mm lens, camera at ground level **+** *(iluminacion/contraluz-borde)* strong rim light from behind, dark negative fill **+** *(estilos/comercial-premium)* high-end commercial finish, controlled reflections, crisp product edges

### Option B: Claude skills

The skills teach Claude how to build prompts for you.

- **Claude Code:** Copy the skill folder to `~/.claude/skills/` or to `.claude/skills/` in your project.
  ```bash
  git clone https://github.com/ZasStudio/promptoteca.git
  cp -r promptoteca/skills/* ~/.claude/skills/
  ```
- **Claude (web or desktop):** Zip the skill folder and upload the `.zip` file as a custom skill.

Then ask: *“Write an image prompt for a bottle of pisco in a bar in Barranco at sunset.”*

## 🙌 Contribute in five minutes (no coding)

Community contributions grow the library. The easiest way to get started:

1. Copy [`plantillas/entrada.md`](plantillas/entrada.md).
2. Fill it in with a style, shot or lighting setup you know well and have tested.
3. Open a pull request.

See **[CONTRIBUTING.md](CONTRIBUTING.md)** for the full guide. New to GitHub? Look for the [`good first issue`](https://github.com/ZasStudio/promptoteca/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) label. Those issues are for you.

## Principles

- **Tested, not invented.** Use every fragment in at least one real generation tool before submitting it.
- **Technique over imitation.** Describe the look through lighting, lens, color and composition. Avoid “in the style of [living artist]”.
- **Prompts in English, explanations in Spanish.** The tools perform better in English, and the community learns in Spanish.
- **Respect image rights.** Only upload examples you generated yourself or that carry a free license.

## License

[MIT](LICENSE): Use the library for personal and commercial projects, client work and classes. Keep the license notice.

---

Started by [ZAS Studio](https://github.com/ZasStudio) in Lima, Peru 🇵🇪
