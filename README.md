# Legendbound: Mythoria

**The official wiki of Legendbound: Mythoria.**

Explore the heroes, lore, and world of Mythoria through an interactive hero select: browse each champion's portrait, splash art, abilities, and origin story.

## Heroes

| Hero | Title | Role |
|---|---|---|
| Mnemonia | The Sound of Harmony | Support - Enchanter |
| Theonisus | The Justicar | Frontline - Vanguard |
| Ophiselia | The Coiling Oracle | Mage - Crowd Control |
| Mediandre | The Shackled Spectre | Bruiser - Crowd Control |
| Aegiron | The Demigod Warrior | Frontline - Vanguard |

More heroes are on the way.

## Categories

- **Heroes:** open now.
- **Lore**, **Items**, and **Mythoria:** coming soon.

## Visiting the wiki

Open `index.html` to pass through the gate and enter the categories. The site works offline after your first visit, and updates arrive automatically on your next visit or refresh.

## For contributors

Hero data lives in `heroes/`, one file per hero. Art lives in `assets/`. To add a hero:

1. Add the portrait, splash art, and skill icons to the `assets/` folders. See [`assets/README.md`](assets/README.md) for names and sizes.
2. Copy an existing file in `heroes/` and rename it to the hero's name.
3. Edit the name, title, role, location, lore, and skills.
4. Add a `<script src="heroes/<name>.js"></script>` line to `heroes.html`, above `heroes/locked.js`.

Images can be dropped into `assets/` as PNG or JPG. They're converted to WebP automatically on push.

## Credits

Legendbound: Mythoria is a fan-made, non-commercial wiki. All characters, names, and art belong to their respective creators.
