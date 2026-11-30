#!/usr/bin/env bash
# Crea las etiquetas y los 25 issues iniciales de Promptoteca.
# Requisitos: GitHub CLI instalado (https://cli.github.com) y sesión iniciada con `gh auth login`.
# Uso: desde la carpeta del repo →  bash scripts/crear-issues.sh

set -euo pipefail
REPO_URL=$(gh repo view --json url -q .url)

gh label create "good first issue" --color 7057ff --description "Ideal para tu primer aporte" --force
gh label create "nueva entrada"    --color 0e8a16 --description "Entrada nueva para la biblioteca" --force
gh label create "revisar"          --color d93f0b --description "Algo no funciona como debería" --force
gh label create "skills"           --color 1d76db --description "Mejoras a las skills de Claude" --force

crear() { # tipo carpeta nombre descripcion
  gh issue create \
    --title "[Entrada] $3" \
    --label "good first issue" --label "nueva entrada" \
    --body "Crea la entrada **$3** en \`biblioteca/$2/\` (tipo: \`$1\`).

**Qué debe lograr:** $4

**Cómo hacerlo:** copia \`plantillas/entrada.md\`, llénala y abre un Pull Request. Guía paso a paso en [CONTRIBUTING.md]($REPO_URL/blob/main/CONTRIBUTING.md). No necesitas saber programar.

Comenta aquí \"yo lo tomo\" para que nadie más lo haga a la vez. 🙌"
}

# Iluminación
crear iluminacion iluminacion "Golden hour"            "Luz cálida y rasante del atardecer con sombras largas."
crear iluminacion iluminacion "Hora azul"              "Ambiente frío justo después del atardecer, con luces de ciudad encendidas."
crear iluminacion iluminacion "Rembrandt"              "Retrato con el triángulo de luz en la mejilla del lado en sombra."
crear iluminacion iluminacion "Butterfly (beauty)"     "Luz frontal alta para cosmética y retrato de belleza."
crear iluminacion iluminacion "Flash directo nocturno" "Look de flash de cámara compacta: duro, frontal, fondo oscuro."
crear iluminacion iluminacion "Luz de vela"            "Iluminación íntima y cálida, de muy baja intensidad."
crear iluminacion iluminacion "Mediodía duro"          "Sol vertical con sombras muy marcadas y alto contraste."

# Planos
crear plano planos "Picado"                  "Cámara alta mirando hacia abajo: vulnerabilidad o vista de conjunto."
crear plano planos "Plano holandés"          "Cámara inclinada para tensión o energía."
crear plano planos "Sobre el hombro"         "Over-the-shoulder para conversaciones y POV de cliente."
crear plano planos "Plano general de ubicación" "Establishing shot que sitúa la escena en su lugar."
crear plano planos "POV en primera persona"  "La cámara es los ojos del usuario, ideal para UGC y producto en uso."
crear plano planos "Perfil tres cuartos"     "Retrato en 3/4, el ángulo más favorecedor para rostros."
crear plano planos "Producto flotante"       "Producto suspendido en el aire con elementos orbitando."

# Estilos
crear estilo estilos "Blanco y negro noir"   "Alto contraste, sombras profundas y atmósfera de misterio."
crear estilo estilos "Retro VHS 90s"         "Textura de video casero noventero, colores lavados y ruido."
crear estilo estilos "Pastel simétrico"      "Composición simétrica frontal con paleta pastel suave."
crear estilo estilos "Splash de líquido"     "Salpicaduras congeladas para bebidas y cosmética."
crear estilo estilos "Gastronomía peruana gourmet" "Platos peruanos con presentación de restaurante de autor."
crear estilo estilos "Mercado peruano"       "Color, texturas y vida de un mercado tradicional del Perú."
crear estilo estilos "Textil andino"         "Patrones, lanas y colores de la textilería andina como fondo o protagonista."
crear estilo estilos "Malecón limeño"        "Costa de Lima: acantilados, mar gris y luz de la tarde."
crear estilo estilos "Desierto costeño"      "Dunas y luz intensa del desierto de la costa peruana (Ica, Paracas)."

# Otros
gh issue create --title "Traducir el README al inglés (README.en.md)" --label "good first issue" \
  --body "Crea \`README.en.md\` con la traducción del README y añade un enlace a ella al inicio del README en español."
gh issue create --title "Añadir ejemplos de antes y después a la skill revision-anti-ia" --label "skills" \
  --body "Agrega a \`skills/revision-anti-ia/\` un archivo \`ejemplos.md\` con 3 casos: prompt original, problema detectado y prompt corregido."

echo "✅ Issues creados."
