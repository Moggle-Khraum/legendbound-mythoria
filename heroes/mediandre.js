// Mediandre, the Shackled Spectre
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'mediandre',
  name: 'MEDIANDRE',
  title: 'The Shackled Spectre',
  role: 'Frontline - Tactician',
  region: 'Ruined Sacrificial Crypt',
  unlocked: true,
  palette: { primary: '#9ff5d0', accent: '#c8aa6e', glow: '#e6fff4' },
  portrait: 'assets/portraits/meddy_face.webp',
  figure: 'assets/full/full_med.webp', // floating spectre: no feet, so it hovers over the altar
  shadow: 'floating',  // shadow modes: 'feet' (default), 'floating', 'coil'
  // ---------------------------------------------------------------
  // TUTORIAL: shadow for a floating figure (no feet, like a spectre)
  // ---------------------------------------------------------------
  // The shadows live in heroes.html, inside the Full Body scene:
  //   <div class="shadow pool" style="left:...">     soft, wide shadow
  //   <div class="shadow contact" style="left:...">  tight, dark shadow
  //
  // 1) One centered shadow instead of two (a ghost has no two feet):
  //    delete one of each pair, then set the remaining ones to left: 51.5%
  //
  // 2) Position (the altar disc is at 51.5% across, 66% down the scene):
  //    - style="left: 51.5%"  centres it horizontally
  //    - CSS "top: 66.2%" sets how far down the disc it sits
  //    - For a hovering look, raise it a little: top: 62% (smaller number = higher)
  //
  // 3) Size (percent of the scene):
  //    - width / height on .scene .pool     (soft shadow, for example 24% x 7%)
  //    - width / height on .scene .contact  (dark core, for example 10% x 2.5%)
  //    - A floating figure looks better with a SMALLER shadow than a standing one
  //
  // 4) Opacity: the last number in the rgba(...) colour.
  //    - 0 = invisible, 1 = solid. For a ghost, try 0.35 for .pool and 0.5 for .contact
  //
  // 5) Softness: the blur in the filter on .shadow elements (larger = softer).
  //
  // To switch the figure on and off, see the figure line above.
  // ---------------------------------------------------------------
  forms: [
    { name: 'Base', splash: 'assets/splash/Mediandre.webp' }
  ],
  bio: [
    'Once the beloved daughter of the king of a forgotten kingdom, Mediandre was cherished by her father and loved by the one she would have chosen. Her mother’s greed, however, could not be hidden. To grant her own ambitions power beyond the kingdom, the queen offered her daughter to the black altar in the sacrificial chamber. Her last sight was of her lover and father reaching for her, trying to save her.',
    'Thousands of years later, she wakes. Her soul endures, bound to the altar that claimed her, with the shackles still locked around her arms. The Shackled Spectre now roams the ruined crypt, dragging her chains through the ruins that were once her home.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Fettered Soul', cost: 'Passive',
      desc: 'Mediandre’s abilities inflict Fetter stacks on enemy heroes. At maximum stacks, spectral chains briefly bind their target, restricting their movement.',
      icon: 'assets/skills/mediandre/fetter.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Spectral Chains', cost: '55 Mana • 7s CD',
      desc: 'Unleashes spectral chains in a straight line, damaging and tethering the first enemy hit. Enemies who stray too far snap the chains, suffering additional damage and a brief stun.',
      icon: 'assets/skills/mediandre/chains.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Chainguard', cost: '65 Mana • 12s CD',
      desc: 'Summons rotating chains around herself, granting a protective shield and knocking back nearby enemies who attempt to approach.',
      icon: 'assets/skills/mediandre/guard.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Soul Rend', cost: '60 Mana • 10s CD',
      desc: 'Transforms into a spectral claw and surges forward, tearing through enemies in her path while briefly becoming ethereal.',
      icon: 'assets/skills/mediandre/rend.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Abyssal Altar', cost: '120 Mana • 100s CD',
      desc: 'Summons an enormous spectral altar that grasps and binds enemies within its area. After a brief delay, its chains pull trapped enemies inward and stun them.',
      icon: 'assets/skills/mediandre/grasp.webp'
    }
  ]
});
