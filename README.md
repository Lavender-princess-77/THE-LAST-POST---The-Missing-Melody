# THE LAST POST: The Missing Melody

A cozy, playable 2D pixel-art exploration and musical puzzle game built as a genuine custom **HTTP 404** experience for the **haX.baby 404 Hackathon (29–30 November 2026)**.

---

## Story & Premise

Somewhere beyond broken links and mistyped URLs sits a tiny magical post office that delivers forgotten songs, unsent letters, and small pieces of happiness.

One morning, **Parcel #404** arrives with no destination—its address ink has faded into five faint musical staff lines, and the entire postal town's music stalls. As the temporary postmaster, you explore three interconnected districts, repair mechanical sorting equipment, restore a gear-driven music box, perform the missing melody, decode the lost address, and deliver Parcel #404 to **Clara Finch** at **404 Starlight Lane**.

---

## Controls

| Action | Desktop | Mobile / Touch |
|---|---|---|
| Move | `W A S D` or `Arrow Keys` | On-screen directional pad |
| Run / Hurry | Hold `Shift` | — |
| Interact / Continue | `E`, `Space`, or `Enter` | Large `Interact` button |
| Open Clue Journal | `J` | `Journal` HUD button |
| Open Satchel (Inventory) | `I` | `Satchel` HUD button |
| Open Town Map | `M` | `Map` HUD button |
| Puzzle Keys | `1–4`, `Space`, `Arrows` | On-screen puzzle buttons & dials |
| Pause / Settings | `Esc` | `Pause` button |

Always-visible **Home** (`/`) and **Back** navigation controls remain pinned in the top bar across every screen.

---

## Technologies Used

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **HTML5 2D Canvas** (custom procedural pixel-art tile, sprite, mission markers, and particle renderer)
- **Web Audio API** (zero external audio dependencies; real-time synthesized ambient music, pitched tuner tones, rhythm percussion, and 16+ sound effects)
- **Lucide React** (crisp UI affordance icons)

---

## Five Connected Missions & Puzzle Mechanics

1. **Mission 1 — The Little Music Box (Post Office)**: Listen to a short 4-note melody and reproduce it using interactive musical buttons (`1–4`) to recover **Melody Fragment I**.
2. **Mission 2 — The Acoustic Frequency Tuner (Delivery Workshop)**: Turn the physical rotary frequency dial (via drag, slider, or arrow keys) to match the hidden musical tone (`440 Hz`) and recover **Melody Fragment II**.
3. **Mission 3 — Rhythm Parcel Machine (Delivery Workshop)**: Flip the wooden track lever to the Melody Vault, listen to the 4-beat parcel rhythm, and reproduce it with timed `Space` / `Stamp` inputs to recover **Melody Fragment III** and unlock the Music Garden.
4. **Mission 4 — Mechanical Melody Instrument (Music Garden)**: Adjust three brass pitch pipes (`Low Reed`, `Mid Chime`, `High Flute`) to match the hidden 3-note chord and recover **Melody Fragment IV**.
5. **Mission 5 — Final Delivery (Starlight Final Mailbox)**: Combine all 4 recovered melody fragments and perform the final sequence (`1–4`) to reveal Parcel #404's destination (**Clara Finch · 404 Starlight Lane**) and trigger the musical finale.
6. **Optional Clues & Secret**: Inspect the Reception Desk, Locked Cedar Cabinet, Address Decoder Desk, Lost Visitors' Guestbook, and discover the **Starlight Stamp** to unlock the **Overgrown Secret Mailbox**.

---

## Audio Implementation

- Starts completely silent; `AudioContext` initializes only on explicit user interaction.
- Adaptive procedural soundtrack that shifts harmony by area (`Post Office`, `Workshop`, `Music Garden`) and adds melodic layers as you recover **Melody Fragments I, II, and III**.
- Includes mute/unmute toggle, volume slider, and full visual cues so every puzzle is playable with sound disabled.

---

## HTTP 404 Architecture & Netlify Deployment

To satisfy genuine custom HTTP 404 compliance (never redirecting missing paths to `/404` with HTTP 200 or using a `/* /index.html 200` SPA fallback):

1. `vite.config.ts` sets `base: '/'` so all built assets resolve from root-relative `/assets/...` paths even when visiting deep nested nonexistent URLs (e.g., `/town/forgotten-address`).
2. During `npm run build`, the Vite `closeBundle` hook copies `dist/index.html` to `dist/404.html`.
3. `netlify.toml` configures `publish = "dist"` **without** any catch-all `/* /index.html 200` rewrite, so Netlify natively serves `dist/404.html` with an actual **HTTP 404** status for any nonexistent route while serving `/` with **HTTP 200**.
4. `vite.config.ts` also includes dev/preview middleware so local `vite` and `vite preview` return HTTP 404 on unknown HTML paths too.

### Local Development

```bash
npm install
npm run dev
```

### Production Build & Local Preview

```bash
npm run build
npm run preview
```

### Netlify Deployment

1. Push this repository to GitHub.
2. Connect the repository in Netlify (or deploy via `npx netlify-cli deploy --prod --dir=dist`).
3. Netlify reads `netlify.toml` (`command = "npm run build"`, `publish = "dist"`).

### HTTP 404 Verification Commands

Replace `https://YOUR-DOMAIN` with your deployed Netlify URL (or `http://localhost:3000` locally):

```bash
curl -I https://YOUR-DOMAIN/
curl -I https://YOUR-DOMAIN/this-page-does-not-exist
curl -I https://YOUR-DOMAIN/town/forgotten-address
```

Expected status codes:
- `/` → `HTTP/2 200` (or `HTTP/1.1 200 OK`)
- `/this-page-does-not-exist` → `HTTP/2 404`
- `/town/forgotten-address` → `HTTP/2 404`

---

## AI Tool Disclosure & Asset Credits

- **AI Assistance**: Built in Google AI Studio Build mode using Gemini to assist with architecture, gameplay logic, procedural pixel-art rendering, Web Audio synthesis, and UI styling.
- **Visual & Audio Assets**: 100% of sprites, environments, item SVG illustrations, and synthesized music/SFX are generated procedurally in-code with HTML5 Canvas, inline SVG, and the Web Audio API. Typography uses Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`) and UI icons use `lucide-react`.
