// Theonisus, the Justicar
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'theonisus',
  name: 'THEONISUS',
  title: 'The Justicar',
  role: 'Frontline • Paladin of the First Light',
  region: 'The First Light',
  unlocked: true,
  palette: { primary: '#f5d08a', accent: '#d8b76a', glow: '#fff3c4' },
  portrait: 'assets/portraits/theo_face.png',
  background: 'assets/backgrounds/bg_theo.png',
  forms: [
    { name: 'Base', splash: 'assets/splash/Theonisus.png', fullscreen: 'assets/full/full_theo.png' }
  ],
  bio: [
    'Theonisus, the Justicar is a melee Strength hero built to stand on the front line and keep his team alive. A paladin of the First Light, he shields the weak and judges the wicked wherever hope fades, using healing, barriers, and crowd control to sustain allies and control fights.',
    'With Devotion, Holy Light, Inner Fire, Repulse, and God’s Hands, he is a durable sustain-and-CC frontliner hero.'
  ],
  skills: [
    { key: 'P', slot: 'Passive', name: 'Devotion', cost: '—', desc: 'Description coming soon.', icon: 'assets/skills/demigod-paladin/persistence.png' },
    { key: 'Q', slot: 'Skill I', name: 'Holy Light', cost: '—', desc: 'Description coming soon.', icon: 'assets/skills/demigod-paladin/holyLight.png' },
    { key: 'W', slot: 'Skill II', name: 'Inner Fire', cost: '—', desc: 'Description coming soon.', icon: 'assets/skills/demigod-paladin/innerFire.png' },
    { key: 'E', slot: 'Skill III', name: 'Repulse', cost: '—', desc: 'Description coming soon.', icon: 'assets/skills/demigod-paladin/repulse.png' },
    { key: 'R', slot: 'Ultimate', name: 'God’s Hands', cost: '—', desc: 'Description coming soon.', icon: 'assets/skills/demigod-paladin/godsHands.png' }
  ]
});
