# Valet 2099

Futuristic 3D parking game for the browser (WebGL): 20-job career, timed rush mode (solo or online), garage, and an open world playable solo or online (WebRTC, up to 8 players). Vanilla JS + a bundled Three.js r188 + PeerJS. No framework, tests or linter; the only backend is the active-player counter. Everything ships as one self-contained `index.html`.

## Commands

- `npm run build`: bundles `src/` into `index.html` (under a second). A clean build is the only automated check.
- `npm run watch`: rebuilds on JS/CSS changes.
- `node build.mjs --dev`: also exposes the game instance as `window.G` for the console.
- `node models.mjs`: converts the FBX files in `source/` (local, not committed) into `src/models.bin`, `src/models.json` and `src/img/car-*.webp`. Needs Python with Pillow. Run it only when a model or its settings change; the output is committed.
- Netlify builds to `dist/index.html`. Any `--out` ending in `index.html` outside the root also gets the PWA files (manifest, icons, `sw.js`) from `pwa.mjs`; the root `index.html` stays a single file without them.

`index.html`, `dist/`, `yedek/` (old versions) and `node_modules/` are gitignored. Edit `src/`, never `index.html`.

## Do not read whole

| File | Why | Instead |
|---|---|---|
| `src/three.js` | 724 KB, bundled Three.js | alias table below; never edit except to add an export |
| `src/style.css` | 239 KB, only the base64 Saira font | nothing to edit here |
| `src/models.bin`, `src/models.json` | generated car geometry and dimensions | change `models.mjs` and rerun it |
| `index.html`, `yedek/` | build output / old copies | read `src/` |
| `src/game.js` | 206 KB | grep a symbol from the map below, read that range |

Lines holding `km`, `pr`, `mr` and `t0` in `game.js` are 2-18 KB each. Pipe grep on that file through `cut -c1-200`.

## Files

- `main.js`: entry; imports the CSS and calls `Ov.boot()`.
- `game.js`: core game. Recovered from a minified build, so names are short and meaningless.
- `world.js`: open world. `WD` map layout, `World` (rooms, rivals, chat, rewards, its HUD and menu), `Rival`, `Tag`.
- `arena.js`: online Rush. `AD` arena layout, `Arena` (lobby, match, bays, power-ups, car contact, HUD, podium). The host owns `st` and broadcasts it whole (`m`) plus one-off events (`x`); clients only ask (`b` claim, `u` use, `y` ready, `p` profile).
- `cars.js`: `CARS` (used as `mr`): name, class, price and stats of each car, merged with its dimensions from `models.json`.
- `models.js`: `load()` inflates `models.bin` at boot, `model(id)` returns the meshes of a car (`hi`, `lo`, `wheelHi`, `wheelLo`), `skins` the carbon and grille images.
- `city.js`: `Town` (towers, trees, signs, traffic) and `Probe` (live reflections). Used only by layouts with `blds`.
- `cockpit.js`: `Cockpit`, `g.cab`, the mechanics of the first-person view (camera mode 3): steering, hands (`grab`, `target`, two-bone `reach`), paddles, lever, mirror and reversing camera (`views`), head and camera (`place`). Exists only while that view is active. Everything is in eye space (x left, y up, z forward) in its own scene, drawn over the world after a depth clear.
- `cabin.js`: the look of each interior. `CABS` holds the per-car data (wheel `w`, dash profile `dash`, cluster `cl`/`lay`, screen `info`, extra gauges `aux`, materials, seat, door and shifter kinds), `MAKE` the parts only that car has, `shell`/`seat`/`door`/`dash` the shared base, `Kit` the geometry helpers. `places` puts the screens, `rimOf` builds the wheel; hands follow `rho` (rim outline) and `girth` (rim thickness), so change the wheel shape there only. Keep the shifter top at y -0.382 and the lever in place: the hand poses depend on them.
- `gauges.js`: live instruments. `DIALS` holds the analog layouts (also used for the bezels), `DIGITAL` the screen layouts, `display` the centre screen.
- `coin.js`: `Coins`, the collectible credits of a level (instanced token, glow disc, beam, pickup animation).
- `ring.js`: ring road around the open world. `at(s, d)` / `loc(x, z)` map lap distance and lateral offset, `wall` / `fence` are its analytic barriers, `Track` counts checkpoints, `Ring` is the mesh, `RINGFLOOR` the road shader (built from the same constants).
- `race.js`: `Race`, sprint and lap races, speed trap, results and its UI; owned by `World` as `world.race`. The host starts a race, each client times itself.
- `swap.js`: `Swap`, `g.swap`, the in-world car picker (actions `c-`): side-view SVG previews drawn from the car data, free-spot search, swap without a level reload. `World.share` sends the new profile (`p`), `World.change` rebuilds that rival in place.
- `dev.js`: `Dev`, `g.dev`, the developer panel unlocked by the `enes2027` code (actions `d-`, saved in `save.dev`). `live` is the single gate: open world, not in a race. `pre` sets `v.mod` (nitro, drift, speed, gravity) and `taint` (blocks records), `sim` runs the four hydraulic corner springs, `wire` adds height and corners to the `s` message.
- `gfx.js`: `Graphics`, `g.gx`, graphics options (actions `g-`, screen `#gfx`, saved in `save.set.gx`). `OPT` is the single table behind the UI, validation (`sane`) and cost bars; `PRE` holds the presets, `TOUCH` the phone limits. `make` turns a preset into `gfx.q`, `apply` diffs and applies it live, `tune` sets the level side (wetness, distance, traffic, filtering), `feed` passes the scene state to the passes, `lost`/`found` handle context loss.
- `wheels.js`: `Wheels`, `g.rims`, wheel and tyre customisation (actions `r-`, tab in the garage and in the car picker, saved per car in `save.wheels`, owned items in `save.parts`, both by index). `ITEMS` holds the options and prices: append, never reorder. `lookOf` turns a choice into geometry and material values; the outer tyre radius never changes, only the rim share, so arches stay valid. `take`/`drop` are the shared, reference-counted pool that `Il.wear` uses. Shapes are the `x-` branches of `Ll`.
- `passes.js`: `Passes`, `gfx.px`, optional render passes (history for reflections, air, motion blur, depth of field, upscaling). Targets and materials exist only while their option is on.
- `ssr.js`: screen-space reflections, marched inside the floor and `shine` materials against the previous frame (`SS`); on only during the main render.
- `mobile.js`: `Mobile`, `g.mob`, everything for touch devices (`mob.on`, body class `tch`): touch controls (`data-k` held, `data-p` key press), steering types, race/room drawer, fullscreen, install, service worker. Inactive on desktop.
- `mobile.css`: all touch styles, scoped under `.tch`; phones are `max-height:520px`.
- `live.js`: `Live`, `g.live`, the active-player badge (`#live`, body class `lv` shifts the top-right HUD down): players online now and players in a game. One anonymous id per browser (localStorage `valet-live-id`) plus a random id per page, so tabs and refreshes count once. Heartbeat every 15 s to `/api/live`, at once on tab focus or menu/game change, `leave` beacon on `pagehide`, paused in hidden tabs, backs off on errors; runs only in the site build over https, otherwise stays hidden. `netlify/functions/live.mjs` answers it from strongly consistent Netlify Blobs: one entry per page (`on/id.tab.state.time`, state 0 menu, 1 playing, x left), counted for 40 s, older or unknown keys deleted, no personal data.
- `sw.js`: service worker template, network first; `pwa.mjs` fills in the build id.
- `net.js`: PeerJS networking. The host relays; `clean()` validates every incoming message.
- `save.js`: `fix()` sanitises saves; `pack`/`unpack` handle save codes.
- `lang.js`: newer TR/EN strings, merged over `t0` in `game.js`.
- `look.js`: `SIGN` colours and canvas-drawn textures (signs, turntable, plate), see-through shader.
- `post.js`: post-processing GLSL (AO, final grade, output, upscaler, air, motion blur, depth of field).
- `img/`: processed `crew-*.jpg` photos of the Credits screen (384 px, `<img>` tags; the site build ships them as `img/name-hash.jpg` next to `index.html` and `sw.js` caches them, the root build inlines them). The `.jpeg` originals are not bundled and not committed.
- `ui.css`: colour variables and most screens. `extra.css`: open-world menu, room/chat, code box.

## game.js symbol map

Grep `<name> = class`, or `<name> = ` for data.

| Classes | | Data and helpers | |
|---|---|---|---|
| `hh` | Game; instance `Ov`, often `this.g` elsewhere | `km` | themes: neon, sky, vault, orbit, day, studio |
| `Zl` | UI: HTML, screens, HUD, minimap | `pr` / `Gm` | 20 career levels / rush map |
| `El` | renderer, post chain, adaptive resolution | `mr` | cars (stats and body shape) |
| `Bl` | car physics | `Xn` / `Lo` | paints / neon colours |
| `Il` | car model | `grit` / `neonK` | road noise texture size and filter / neon light on the road |
| `Ol` | level geometry | `Fo` | stars needed per district |
| `kl` | moving obstacles | `r0` / `tidy` | default save / sanitise save |
| `Hl` | parking target marker | `Ee(key)` / `No()` | translate / current language |
| `Vl` / `Wl` | particles and skids / guide lines | `at(sel)` | querySelector |
| `Xl` | camera rig | `Do(id)` | car spec by id |
| `wl` | floor mirror | `Vm` | layout definition to colliders and bays |
| `ql` / `Yl` | input / audio | `sh`, `oh`, `zl` | box hit, circle hit, collision response |

## Runtime flow

- `hh.frame` runs `play` (fixed 120 Hz `step`) or `menuTick`, then `world.tick` in the open world, then `draw`.
- `state`: boot, menu, play, pause, done, fail. Modes: `free` = open world, `rush` = rush, `duel` = online Rush, otherwise career level `idx`.
- Online (`g.online`) pause and settings never stop the game: `g.block` only mutes the driving input.
- `start(index | 'rush' | 'world' | 'duel')` builds a level and `menu(screen)` returns to the menu; both go through the `go()` fade.
- UI: a button with `data-a="action" data-v="value"` reaches `hh.action()`. Actions starting with `w-` go to `World.act()`, `a-` to `Arena.act()`, `m-` to `Mobile.act()`, `c-` to `Swap.act()`, `d-` to `Dev.act()`, `g-` to `Graphics.act()`, `r-` to `Wheels.act()`. `Zl.build()` recreates all HTML on language change; `ui.show(id)` switches `.scr` screens.
- The open world with theme `sky` renders as `day`. `vault` is career/rush only.
- Render layers: 0 appears in the floor mirror, 1 does not.

## Car bodies

- Bodies come from `models.mjs`: `LIST` holds id, FBX number and length in metres, `SLOT` maps FBX materials to slots. `hi` is the driven and rival car, `lo` the instanced parked and traffic car (`Sv`).
- Slots are materials (`gs` and `Il`): only `paint` takes the player's colour. Neon strips, wheel wells, floor pan and exhaust glow are generated by the converter.
- Each car carries its own `lock` (largest drawn steering angle), `drop` (largest body drop), `xf`/`xr` (wheel centres), `cab` (windscreen base, cabin width, roof height; used by the cockpit and cameras), `exhaust`, `plateY`/`plateZ`/`plateT`, and `top`/`under`/`win` (side outline for the car picker). The converter picks `lock`, ride height and front wheel width so the wheels clear the body.
- `Il.pose(h, y)` turns the corner heights into body tilt; `LIFT` is the suspension travel, beyond it the wheel leaves the ground.
- The stock wheel (`rim: 'model'`) is the model's own, reshaped by `remap`; every other rim is built by `Ll`.

## Three.js aliases

Import from `./three.js`, not `three`. If a class is missing, find its alias in `src/three.js` and add it to the export on the last line.

`Fe` Mesh, `Ui` InstancedMesh, `At` Group, `nr` Scene, `go` Points, `nt` BufferGeometry, `Ot` BufferAttribute, `un` InstancedBufferAttribute, `ei` Box, `Mt` Plane, `$t` Cylinder, `ss` Sphere, `tn` Torus, `nl` Ring, `lr` Circle, `tl` Lathe, `fn` Extrude, `rl` ShapeGeometry, `ci` Shape, `ct` MeshBasicMaterial, `Ri` MeshStandardMaterial, `os` MeshPhysicalMaterial, `yt` ShaderMaterial, `Vi` CanvasTexture, `Ft` WebGLRenderTarget, `$` Vector2, `C` Vector3, `pt` Vector4, `Pe` Matrix4, `wi` Quaternion, `ve` Color, `Bt` PerspectiveCamera, `bo` DirectionalLight, `yo` HemisphereLight, `So` SpotLight, `Pt` DoubleSide, `cn` RepeatWrapping, `kt` SRGBColorSpace, `Dt` HalfFloatType.

## Where to change things

- Career level: `pr` (five per theme, in order). Fields: `size`, `start [x,z,deg]`, `target [x,z,deg,'any'|'out']`, `par`, `rows`, `walls`, `pillars`, `cones`, `movers`, `chips`. `out` means backing in.
- Open-world map: `WD` in `world.js`; roads lie at x/z = -96, -32, 32, 96. `ring: true` adds the ring road; its size, gates, start, finish and speed trap are the constants at the top of `ring.js`.
- Car, paint, neon: `cars.js`, `Xn`, `Lo`. `move()` in `save.js` maps the car ids of old saves to the new list by index. Saves store paint and neon by index and stars by level index, so append, never reorder.
- Driving feel: `Bl.step` and `stats` in `mr` (`vmax` real top speed in m/s, `low` and `acc` the launch curve, `pull` the multiplier of the shared `PULL` curve above 60 km/h). `GEARS` holds the 7 shift points as fractions of `vmax`. `man`/`ask` are the manual gearbox. Keep behaviour below 60 km/h (16.7 m/s) as it is: parking depends on it. Theme light, fog, grip: `km`.
- Text: add every key to both `TR` and `EN` in `lang.js`, read it with `Ee('key')`. The menu text "20 görev, 4 bölge" and the `/60` star total are hardcoded.
- Interface: HTML in `Zl` (open-world menu in `World.menu`), styles in `ui.css` or `extra.css`.

## Rules

- The localStorage key `valet2099` must not change; players have progress under it.
- New save field: default in `r0()`, validation in `fix()` in `save.js`. Loaded saves always pass through `fix()`.
- Raise `PROTO` in `net.js` when a message format or the open-world map changes; validate new messages in `clean()`.
- Escape player text (`ch()` or `textContent`) before it reaches HTML.
- `game.js` and `world.js` import each other: use neither's imports at module top level.
- Assets are inlined into the HTML, except the `.jpg` files of the site build: keep images small and load nothing from external URLs.
- Free GPU resources (`dispose`) for anything created per level.
- No comments in the code. New modules follow `world.js` style: ES modules, no semicolons, single quotes, two spaces. In `game.js`, match the surrounding code and do not reformat or rename.
- Look: car cockpit. Ember orange `--em` on near-black, segmented LED bars, slanted plates, wide Saira type. No blue interface, no lime-on-black. Use the variables in `ui.css`; canvas drawings use `SIGN` in `look.js`.
- Commit messages are in Turkish.
