![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/ccbbsyn-source/crystal-vale/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/ccbbsyn-source/crystal-vale/reward.svg)

Entry for [make.fun bounty](https://make.fun/bounty/best-open-world-game-20261224-0000).

# Crystal Vale — Open World

A complete, original, single-file open-world game that runs offline in a
desktop browser. No dependencies, no network requests: just open
`game/index.html`.

## Play

- **WASD** — move across the 4200×4200 vale
- **Shift** — sprint
- **Mouse click** — swing your sword at slimes

## World

Four villages with houses, the Crystal Spire, Sun Lake, Windmill Hill and
the Old Ruins, connected by roads; a river, 520 trees, rocks and flowers.
Collect all **12 crystals** to complete the quest while slimes chase you.
Includes a minimap, HUD (health / score / quest), a day–night cycle with
lantern glow, and periodic rain.

## Build / package

`main.ts` (Node standard library only) copies `game/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`.

## License

MIT — see `LICENSE`.
