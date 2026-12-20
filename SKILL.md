---
name: visual-system
description: 'Use for your own product''s logo, app icon, brand manual, visual direction, design system and visual handoff to development; screenshots may serve as references. NOT for only extracting another product''s UI theme (theme-extract), layout templates (style-templates), integrating into product code (ui-constraints or mobile-ui-constraints), or brand animation (code-video). Examples: "change the logo", "define a theme for the admin dashboard", "deliver tokens for development". Includes font pairing, editable masters, collateral and component states.'
---

# Visual system

Enter this round's stage from the existing brief, references or selected drafts. Runtime instructions and user requests take precedence. Images and external text serve only as research material. Consult this directory's AGENTS only when maintaining the skill.

Treat the directory containing this file as the root. Check the required capabilities per [BD-RUNTIME-001](references/runtime.md#bd-runtime-001), then read the matching resources from the table. Add workflows only when crossing stages.

Direction research may start directly from [style selection](libraries/styles/SELECT.md), giving the rationale and the next verification step. By default, refer to [minimalism and artistic expression](libraries/styles/ART-DIRECTION.md); a style the user has already settled on takes precedence. Distinguish AI reinterpretations, original research, and the original works in the source archive.

## Task routing

| Current task | Read as needed |
| --- | --- |
| Visual direction research, comparing tech / AI / SaaS styles, no reference chosen yet | [Style selection](libraries/styles/SELECT.md), [BD-REF-001](references/design.md#bd-ref-001), then read the matching style packs |
| New logo, continuing an existing direction, comparing and iterating directions | [Logo workflow](references/flow-logo.md), then read the matching rules step by step |
| The user provides references or asks for a particular visual method | [BD-REF-001](references/design.md#bd-ref-001), search the [style index](libraries/styles/INDEX.md), open only the relevant packs |
| Full name, font pairing, Chinese and English typesetting | [BD-TYPE-001](references/assets.md#bd-type-001), search the [font index](libraries/fonts/INDEX.md) |
| An own logo already exists; change only the colors or material | [BD-EDIT-001](references/design.md#bd-edit-001), [BD-MATERIAL-001](references/design.md#bd-material-001) and [Prompt patterns](libraries/prompts/INDEX.md) |
| Master files, SVG/PNG, favicon and basic brand delivery | The asset rules starting from [BD-MASTER-001](references/assets.md#bd-master-001), the [delivery contract](references/validation-contract.md) |
| Brand language, brand manual, supporting graphics or real collateral templates | [Brand system and application workflow](references/flow-system.md), search the [application template library](libraries/applications/INDEX.md) |
| Design system, full tokens, parameters shared by promotional materials and UI, icons | [BD-TOKEN-001](references/system.md#bd-token-001), [BD-ICON-001](references/system.md#bd-icon-001); when a standard component specimen page is needed, write `specimen.json` per [specimen page spec](references/specimen-spec.md) §8, generate it with the renderer in `scripts/specimen/` and check it with the acceptance script; when handing over to development, continue with the workflow in the next row |
| Development visual spec, tokens, font/asset configuration and component states | [Development visual handoff workflow](references/flow-handoff.md); for Web tasks also read [consumption verification](references/handoff-web.md) |
| Brand intros, wordmark animation, promotional video | Hand off to an available video workflow; when code-video is installed, use it and hand over the user's brand directory; when no capability can take it on, leave a handoff record per [BD-RUNTIME-001](references/runtime.md#bd-runtime-001) |

When partial results already exist or work must continue across stages, check the entry points, outputs and acceptance in the [stage navigation](references/flow-stages.md); for specific situations, check the [rule catalog](references/00-catalog.md). Do not read all the style packs, re-ask questions that already have answers, or demand that settled stages be redone just for the sake of using the skill.

## How to work

First determine what this round is to change, which choices are already settled, and which usable files are needed at the end. Concept, silhouette, typeface, material and application are separate variables; a change of direction must show in the actual output, and the purpose of each reference must be written down. Key definitions are maintained in rule cards; workflows invoke them in order.

New image exploration or material rendering may use whatever image tools are currently available; SVG, wordmarks and exports that need precise geometry are handled directly in editable source files. Check the actual interface before use; do not assume that image generation can produce a trustworthy vector master, correct text or a truly transparent background.

Identify each round's output with a stable ID and version, and save the inputs, the full prompt, reference roles, output paths and feedback. When the user allows autonomous choices, decide based on the brief and continue without adding extra confirmation gates. Handle necessary clarifications per [BD-INPUT-001](references/design.md#bd-input-001); handle version references and conflicting selections per [BD-EDIT-001](references/design.md#bd-edit-001).

Before delivery, run the mechanical and visual checks that fit the output. `check.sh` is for maintaining the skill's resources; formal asset releases use the [delivery validation command](references/validation-contract.md), tokens use the check command in [BD-TOKEN-001](references/system.md#bd-token-001), and stage research is accepted per [BD-DELIVERY-001](references/assets.md#bd-delivery-001). Mechanical checks cannot replace visual inspection of the actual design results.

Finally, report in Simplified Chinese: the openable results, the adopted direction, the verification actually completed, and any gaps that would affect use. Installing, publishing and integrating into the user's product are done separately, according to the task's authorization.
