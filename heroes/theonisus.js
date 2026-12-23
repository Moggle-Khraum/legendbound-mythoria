// Theonisus, the Justicar
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'theonisus',
  name: 'THEONISUS',
  title: 'The Justicar',
  role: 'Frontline - Vanguard',
  region: 'Arkum Sanctum',
  unlocked: true,
  palette: { primary: '#f5d08a', accent: '#d8b76a', glow: '#fff3c4' },
  portrait: 'assets/portraits/theo_face.webp',
  background: 'assets/backgrounds/bg_theo.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Theonisus.webp', fullscreen: 'assets/full/full_theo.webp' }
  ],
  bio: [
    'Within the sunlit spires of Aurelia, the Grand Capital, Theonisus, the Justicar serves as a paladin of the Omneus Deux, the holy order of the Church of Arkum Sanctum. Sworn to the First Light, he takes his place where the line breaks and hears the cries of the weak above the clash of steel.',
    'Wherever hope fades, he judges the wicked with a steady hand, raising barriers and binding enemies in place so his allies may endure. As a melee Strength hero, he holds the front line, keeping his companions alive through healing and crowd control.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Persistence', cost: 'Passive',
      desc: 'Gains a sliver of health while out of combat. Nearby allies also benefit.',
      icon: 'assets/skills/demigod-paladin/persistence.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Holy Light', cost: '60 Mana • 8s CD',
      desc: 'Heals allied units in the target area, or deals damage to enemies there.',
      icon: 'assets/skills/demigod-paladin/holyLight.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Inner Fire', cost: '70 Mana • 14s CD',
      desc: 'Empowers self or a nearby hero, greatly increasing damage, attack speed, and movement speed for a short duration.',
      icon: 'assets/skills/demigod-paladin/innerFire.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Repulse', cost: '80 Mana • 12s CD',
      desc: 'Casts a powerful magic at the target area. Enemies in its radius are knocked back and stunned briefly, and take damage.',
      icon: 'assets/skills/demigod-paladin/repulse.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'God’s Hands', cost: '150 Mana • 90s CD',
      desc: 'Casts a global shield that empowers allies and grants them damage-absorbing shields. When a shield expires, it explodes, damaging nearby enemies and healing its target for a small portion of their health.',
      icon: 'assets/skills/demigod-paladin/godsHands.webp'
    }
  ]
});
