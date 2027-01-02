// Hrothgar
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'hrothgar',
  name: 'HROTHGAR',
  title: 'The Orc Warrunner',
  role: 'Frontline - Bruiser',
  region: 'The Eastern Harshland',
  unlocked: true,
  palette: { primary: '#d9573b', accent: '#c8aa6e', glow: '#ffd2b8' },
  portrait: 'assets/portraits/hroth_face.webp',
  figure: 'assets/full/full_hroth.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/hrothgar.webp' }
  ],
  bio: [
    'Description coming soon.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Warpath', cost: 'Passive',
      desc: 'Hrothgar builds Rage stacks whenever he deals or takes hero damage, gaining bonus attack speed and movement speed. At max stacks, his basic attacks cleave nearby enemies.',
      icon: 'assets/skills/hrothgar/warpath.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Bounding Stride', cost: '50 Mana • 8s CD',
      desc: 'Hrothgar leaps forward and crashes down with both axes, damaging and slowing enemies in the impact area. Landing directly on a hero slows more strongly and grants <strong>Warpath</strong> stacks. Can hop small walls.',
      icon: 'assets/skills/hrothgar/stride.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Blood Frenzy', cost: '60 Mana • 12s CD',
      desc: 'Hrothgar enters a berserk state, gaining attack speed, lifesteal, and enhanced cleaving basic attacks while rapidly building <strong>Warpath</strong> stacks.',
      icon: 'assets/skills/hrothgar/frenzy.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Taunting Roar', cost: '55 Mana • 14s CD',
      desc: 'Hrothgar unleashes a terrifying war cry that damages and taunts nearby enemy heroes, forcing them to attack him while reducing incoming damage and generating <strong>Warpath</strong> stacks per taunted hero.',
      icon: 'assets/skills/hrothgar/taunt.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Culling Strike', cost: '120 Mana • 100s CD',
      desc: 'Hrothgar brings both axes down in a brutal execution chop, dealing heavy damage that amplifies into a true execute on low-health targets. If it kills, <strong>Bounding Stride</strong> resets and he gains a surge of <strong>Blood Frenzy</strong> and <strong>Warpath</strong> stacks.',
      icon: 'assets/skills/hrothgar/cull.webp'
    }
  ]
});
