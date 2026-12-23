// Mnemonia — The Sound of Harmony
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'mnemonia',
  name: 'MNEMONIA',
  title: 'The Sound of Harmony',
  role: 'Support • Harmonic Weaver',
  region: 'Aurelia Capital',
  unlocked: true,
  palette: { primary: '#b48cff', accent: '#d8b76a', glow: '#7ef7ec' },
  portrait: 'assets/portraits/mne_face.png',
  forms: [
    { name: 'Base', splash: 'assets/splash/Mnemonia.png' }
  ],
  bio: [
    'Within the sunlit spires of Aurelia, the Grand Capital of Harmony, Mnemonia serves as the High Cantor of the Resonant Altar. Born beneath a rare celestial alignment, she hears the living melody woven into every stone and soul of the empire.',
    'Standing atop the ancient altar, she plucks her golden astral harp to mend fractured wards, calm civil discord, and shield the capital\'s defenders with symphonies of starlight.'
  ],
  skills: [
    { key: 'P', slot: 'Passive', name: 'Echoes of Memory', cost: 'Innate Aura', desc: 'Every third ability cast emits a harmonic pulse, restoring mana to nearby allies and granting 15% bonus movement speed.', icon: 'assets/skills/mnemonia/echoes.png' },
    { key: 'Q', slot: 'Skill I', name: 'Astral Chord', cost: '50 Mana • 6s CD', desc: 'Plucks three luminous strings that arc forward, damaging enemies in a line while healing the lowest-health nearby ally.', icon: 'assets/skills/mnemonia/astral.png' },
    { key: 'W', slot: 'Skill II', name: 'Sanctuary Resonance', cost: '65 Mana • 11s CD', desc: 'Inscribes a harmonic circle beneath an ally, granting a shield that blocks projectiles and echoes back magic damage.', icon: 'assets/skills/mnemonia/sanctuary.png' },
    { key: 'E', slot: 'Skill III', name: 'Crescendo Wave', cost: '70 Mana • 13s CD', desc: 'Unleashes an expanding wave of golden sound that slows enemies in its radius and cleanses crowd control from allies.', icon: 'assets/skills/mnemonia/crescendo.png' },
    { key: 'R', slot: 'Ultimate', name: 'Symphony of the Capital', cost: '100 Mana • 80s CD', desc: 'Channels the chorus of Aurelia for 3.5 seconds, granting nearby allies damage reduction and empowered abilities.', icon: 'assets/skills/mnemonia/symphony.png' }
  ]
});
