# Embervale — Japanese Rural Pixel Style 余烬谷·日式田园像素风

A close-up Japanese rural pixel-art open-world game in a single offline HTML file.
No downloads, no network requests, no external assets — open
`game/index.html` in a desktop browser and play. Or run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
(Node 22.18+) to copy `game/` and `screenshots/` to `out/` and write
`out/dossier.json` with the vendored make.fun library.

## The world (v4 map, v5 style reskin)

The v4 map is unchanged — same 3000×2200 layout, landmarks, roads, building
positions and sizes, camera, HUD and gameplay coordinates. Only the art style
was reskinned to a Japanese rural pixel look: thatch and kawara-tile farmhouse
roofs, shoji windows, engawa porches, indigo noren curtains, sakura / pine /
bamboo / maple trees, dirt roads and a stone-slab main street, rice paddies
and vegetable terraces, stone lanterns, bamboo fences, market stalls with
noren, a kei truck, kappa pond sprites, and an earthy low-saturation palette
with fine dithered pixel texture. A crescent bay and fishing pier sit in the
west, six terrace bands in the middle, a river-valley village in the east,
pine mountains and a waterfall lake in the north, and a bamboo shrine in the
south-east. Full day/night cycle with lit shoji, stone lanterns, fireflies
and a rotating lighthouse beam. 8 named NPCs wander the village.

## Systems

- **Combat** — kappa pond sprites, charging boars and night ghosts chase and hit back.
  Sword swings (click/J), dodge (Space), damage numbers, drops, respawn.
- **Gathering & shop** — chop, mine and pick moon-herbs; buy potions, swift
  boots, a steel sword, turbo and fuel at the market stalls (E, then 1–5).
- **Fishing** — cast by any shore (F), wait for the bite, stop the reel
  marker in the green. Night fishing pays better (Moonfish).
- **Quests** — a 6-quest story chain across every landmark, with a golden
  route, target beacon and quest log (Q).
- **Driving & racing** — enter the car (E), coast-road checkpoints with
  Shift nitro; press R to race for medals and coins.
- **Collecting** — 12 sky crystals, achievements, levels, full map (M).

## Controls

WASD / arrows move · Shift run / nitro · Click or J attack · Space dodge ·
E interact / car / shop · F fish · R race · Q quests · M map · H potion ·
N mute · Esc pause. Demo scenes for screenshots:
`game/index.html?demo=1&scene=town|combat|drive|fishing`.

## License

MIT — see `LICENSE`.
