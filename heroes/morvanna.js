// Morvanna
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'morvanna',
  name: 'MORVANNA',
  title: 'The Crimson Warden',
  role: 'Mage - Universal',
  region: 'Sepulchre of Kings',
  unlocked: true,
  palette: { primary: '#8a6fc0', accent: '#c8aa6e', glow: '#e2d2ff' },
  portrait: 'assets/portraits/morv_face.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Morvanna.webp' }
  ],
  bio: [
    'Description coming soon.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Coiled Aspect', cost: 'Passive',
      desc: 'Movement speed bonuses are 5%–35% stronger (based on level). Every fourth basic attack against a target deals bonus damage and briefly reveals them.',
      icon: 'assets/skills/morvanna/aspect.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Forked Tempest', cost: '50 Mana • 7s CD',
      desc: 'Fires a venomous wave in a cone that damages enemies.<br><strong>Recast:</strong> Launches a piercing straight-line wave to catch fleeing targets, dealing additional damage.',
      icon: 'assets/skills/morvanna/tempest.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Severing Strike', cost: '60 Mana • 11s CD',
      desc: 'Dashes a short distance, slashes in a wide arc, and grants a burst of bonus movement speed.<br><strong>Recast:</strong> Performs an upward line slash that damages and knocks enemies back.',
      icon: 'assets/skills/morvanna/sever.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Predatorial Lunge', cost: '55 Mana • 12s CD',
      desc: 'Leaps to a target area, gaining bonus <strong>movement speed</strong> and <strong>attack speed</strong> upon landing to quickly trigger her fourth-hit bonus.',
      icon: 'assets/skills/morvanna/lunge.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Petrifying Curse', cost: '120 Mana • 100s CD',
      desc: 'Releases a wide cone that punishes enemies based on where they face. Targets looking at her are stunned, while targets turned away are heavily slowed and take increased damage from reduced armor.',
      icon: 'assets/skills/morvanna/curse.webp'
    }
  ]
});
