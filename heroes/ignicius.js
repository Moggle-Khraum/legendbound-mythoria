// Ignicius, the Ironheart Forger
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'ignicius',
  name: 'IGNICIUS',
  title: 'The Ironheart Forger',
  role: 'Frontline - Vanguard',
  region: 'Emberdeep Forge',
  unlocked: true,
  palette: { primary: '#ff7a3d', accent: '#c8aa6e', glow: '#ffd2a8' },
  portrait: 'assets/portraits/igni_face.webp',
  figure: 'assets/full/full_ignicius.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Ignicius.webp' }
  ],
  bio: [
    'Deep within the heart of the Ashen Mountains lies a forge that has burned for centuries, its flames never once extinguished. It is here that Ignicius, a master dwarven blacksmith, forged his reputation as one of the greatest metalworkers in the realm.',
    'Unlike other smiths, Ignicius does not merely shape metal; he commands its very essence. Through ancient forging techniques and an unyielding mastery of fire, he crafts weapons capable of withstanding even the fiercest battles.',
    'But when war threatened his homeland, Ignicius laid down his crafting tools and took up his own creation: a colossal <strong>warhammer</strong> infused with the fury of his forge. Now, he marches onto the battlefield, turning the ground beneath his enemies into molten earth and crushing those who dare stand against him.',
    '<em>“Every metal has its breaking point. Let me show you yours.”</em>'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Forgemaster', cost: 'Passive',
      desc: 'Generates Heat through Basic Attacks and ability casts. At maximum stacks, his next Basic Attack or ability becomes <strong>Empowered</strong>, dealing bonus damage upon hitting enemies. Heat decays out of combat.',
      icon: 'assets/skills/ignicius/forge.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Forge Blast', cost: '50 Mana • 7s CD',
      desc: 'Slams his hammer forward, unleashing a sweeping cone of fire that deals magic damage.',
      icon: 'assets/skills/ignicius/blast.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Hammer Slam', cost: '60 Mana • 11s CD',
      desc: 'Smashes the ground with his hammer, dealing damage and briefly stunning nearby enemies.',
      icon: 'assets/skills/ignicius/slam.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Scorched Ground', cost: '55 Mana • 12s CD',
      desc: 'Hurls multiple blazing emberstones into an area, scorching the ground and dealing continuous magic damage to enemies standing on it.',
      icon: 'assets/skills/ignicius/scorch.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Caustic Anvil', cost: '120 Mana • 100s CD',
      desc: 'Drops a massive anvil onto an enemy, dealing true damage and stunning them. After the stun expires, the target is <strong>silenced</strong> briefly. The impact leaves <strong>Scorched Ground</strong> beneath the target.',
      icon: 'assets/skills/ignicius/anvil.webp'
    }
  ]
});
