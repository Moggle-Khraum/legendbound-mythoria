# Legendbound: Mythoria

A fan-made hero wiki with an interactive hero select screen, inspired by League of Legends, Dota 1, Hon, etc. Pure HTML, CSS, and JavaScript, with no build step.

## Pages

| File | What it is |
|---|---|
| `index.html` | Entry gate. Touch the seal to open the doors and enter. |
| `categories.html` | Four categories: Lore, Heroes, Items, Mythoria. Only Heroes is open. |
| `heroes.html` | Hero select: portrait roster, splash art, abilities, and brief descriptions. |

## Running it

Open `index.html` in a browser, or host the repo with GitHub Pages (Settings → Pages → Deploy from branch `main`, root folder).

Hero data loads from local scripts, so the pages also work when opened directly from disk.

## Adding a hero

1. Add the art to the `assets/` folders. See [`assets/README.md`](assets/README.md) for names and sizes.
2. Copy an existing file in `heroes/` (for example `heroes/theonisus.js`) and rename it to the hero's name.
3. Edit the fields: `name`, `title`, `role`, `region`, `portrait`, `background`, `forms`, `bio`, and `skills`.
4. Add a `<script src="heroes/<name>.js"></script>` line to `heroes.html`, above `heroes/locked.js`.

Heroes appear in the roster in the order their scripts load. Locked placeholders live in `heroes/locked.js`.

### Hero fields

- `forms`: one entry per form, each with `splash` (the art shown on the stage). Add a second entry to get the Form toggle button.
- `skills`: five abilities (P, Q, W, E, R). Each has `name`, `cost`, `desc`, and an `icon` image.
- `background`: optional stage background. Not shown while the splash art is up.

## Project layout

```
index.html          gate
categories.html     categories
heroes.html         hero select
heroes/             one data file per hero, plus locked.js
assets/             portraits, splash art, full-screen art, skill icons, backgrounds
```

## Credits

Hero art and names belong to their creators. This is a non-commercial fan project.
