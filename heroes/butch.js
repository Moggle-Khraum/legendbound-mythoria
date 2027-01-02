// Butch, the Corpulent Abomination
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'butch',
  name: 'BUTCH',
  title: 'The Corpulent Abomination',
  role: 'Frontline - Juggernaut',
  region: 'The Festering Gorge',
  unlocked: true,
  palette: { primary: '#9bb36b', accent: '#c8aa6e', glow: '#e4f2c2' },
  portrait: 'assets/portraits/butch_face.webp',
  figure: 'assets/full/full_butch.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Butch.webp' }
  ],
  bio: [
    'Description coming soon.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Patchwork Stitches', cost: 'Passive',
      desc: 'Gains a stack on every kill, granting bonus Health and Armor. When Health falls below a minimum threshold, heals for a portion of his max Health. Stacks reset to zero if he stops attacking.',
      icon: 'assets/skills/butch/patchwork.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Rending Cleave', cost: '50 Mana • 7s CD',
      desc: 'Slams his Bone Cleaver in a frontal arc, dealing physical damage, slowing, and shredding armor. Outer-edge hits bleed for 3 seconds and take bonus damage from his belly maw.',
      icon: 'assets/skills/butch/rend.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Tethered Feast', cost: '60 Mana • 11s CD',
      desc: 'Throws a hook that tethers a target for 2 seconds, limiting how far they can move from Butch. After 2 seconds, Butch automatically reels them in, dealing damage and slowing them.',
      icon: 'assets/skills/butch/tether.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Bile Miasma', cost: '55 Mana • 12s CD',
      desc: 'Consumes Health while active to emit a toxic miasma, dealing magic damage over time to nearby enemies and allies alike.',
      icon: 'assets/skills/butch/miasma.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Glutton’s Maw', cost: '120 Mana • 100s CD',
      desc: 'Opens his belly maw to vacuum-pull nearby enemies and suppress the closest hero in an uncancellable channel, healing based on their max Health. Deals continuous magic damage over the duration and instantly executes champions below 20% Health. When the channel ends, spits the target forward, dealing damage again and briefly stunning them.',
      icon: 'assets/skills/butch/maw.webp'
    }
  ]
});
