// Vaelthira, the Verdant Exile
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'vaelthira',
  name: 'VAELTHIRA',
  title: 'The Verdant Exile',
  role: 'Marksman - Tactician',
  region: 'Sylvan Jadewood',
  unlocked: true,
  palette: { primary: '#5fd38a', accent: '#c8aa6e', glow: '#d6ffe6' },
  portrait: 'assets/portraits/vael_face.webp',
  figure: 'assets/full/full_vael.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Vaelthira.webp' }
  ],
  bio: [
    'Long before the civilizations of the world, deep within the ancient woodland of Sylvan Jadewood, lived a primordial serpent. She was nothing more than a creature of instinct, hunting beneath the roots of colossal trees. But deep beneath the forest rested the Heartroot, an ancient source of life that connected every living thing within the Jadewood. One day, the serpent was touched by its power. Her instincts became thoughts, her hunger became curiosity, and her scales were infused with emerald magic. She had gained sentience.',
    'The forest’s ancient guardians did not welcome her transformation. They saw her as an unnatural predator that had acquired powers never meant for her, and they cast her out beyond its sacred grounds. Centuries passed. She watched hunters, conquerors, and corruption creep into the woodland that had rejected her, yet she never abandoned it. When the ancient guardians finally vanished, she returned, not to reclaim her place, but to defend the only home she had ever known. The serpent once deemed unworthy now stands as Sylvan Jadewood’s eternal protector.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Heartroot Resonance', cost: 'Passive',
      desc: 'Vaelthira’s attacks and abilities apply <strong>Verdant Marks</strong> to enemies. Upon reaching the required stacks, the target becomes briefly immobilized by spectral vines, empowering Vaelthira’s next basic attack.',
      icon: 'assets/skills/vaelthira/resonance.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Tripleshot', cost: '50 Mana • 7s CD',
      desc: 'Activates her enchanted bow, causing each basic attack to fire three arrows in a spread, dealing physical damage and applying <strong>Verdant Marks</strong>. Each empowered attack consumes mana.',
      icon: 'assets/skills/vaelthira/tripleshot.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Mystic Serpent', cost: '60 Mana • 11s CD',
      desc: 'Releases a magical serpent that pierces through enemies, dealing magic damage.<br><strong>Recast:</strong> The serpent manifests its enormous jaws and chomps the ground, dealing magic damage and stunning enemies caught in the impact.',
      icon: 'assets/skills/vaelthira/snake.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Verdant Shield', cost: '55 Mana • 12s CD',
      desc: 'Grants herself or an allied champion an enchanted shield that absorbs incoming damage for a duration.',
      icon: 'assets/skills/vaelthira/shield.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Forest’s Judgment', cost: '120 Mana • 100s CD',
      desc: 'Marks a large area, summoning enormous roots and spectral serpents from beneath the ground after a short delay, dealing massive magic damage and knocking up enemies caught within.',
      icon: 'assets/skills/vaelthira/judgement.webp'
    }
  ]
});
