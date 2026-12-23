// Kaelen — Vanguard of the High Gate
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'kaelen',
  name: 'KAELEN',
  title: 'Vanguard of the High Gate',
  role: 'Fighter - Royal Sentinel',
  region: 'Aurelia Citadel',
  unlocked: true,
  palette: { primary: '#f59e0b', accent: '#eab308', glow: '#fde68a' },
  bio: [
    'Commander of the First Bastion guarding Aurelia\'s capital gates, Kaelen wields a sun-tempered greatsword forged beneath the Royal Altar.',
    'Where Mnemonia inspires the capital through song, Kaelen stands as its unyielding shield.'
  ],
  skills: [
    { key: 'P', slot: 'Passive', name: 'Citadel Resolve', cost: 'Innate', desc: 'Standing near allies grants bonus armor and magic resistance, increasing for each nearby ally.' },
    { key: 'Q', slot: 'Skill I', name: 'Sovereign Cleave', cost: '40 Mana • 5s CD', desc: 'Sweeps a sun-forged blade in a wide arc, dealing physical damage and searing enemy armor.' },
    { key: 'W', slot: 'Skill II', name: 'Aegis of the Gate', cost: '60 Mana • 12s CD', desc: 'Raises a golden banner-shield, reducing incoming frontal damage by 50% for 2.5 seconds.' },
    { key: 'E', slot: 'Skill III', name: 'Vanguard Lunge', cost: '55 Mana • 11s CD', desc: 'Dashes to strike a target, briefly stunning them and empowering the next basic attack.' },
    { key: 'R', slot: 'Ultimate', name: 'Decree of Dawn', cost: '100 Mana • 75s CD', desc: 'Slams the greatsword into the altar, summoning a pillar of solar fire that knocks up enemies.' }
  ]
});
