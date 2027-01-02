// Ophiselia, the Coiling Oracle
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'ophiselia',
  name: 'OPHISELIA',
  title: 'The Coiling Oracle',
  role: 'Mage - Tactician',
  region: 'Sunken Archive Temple',
  unlocked: true,
  palette: { primary: '#7ef7ec', accent: '#d8b76a', glow: '#e0fffb' },
  portrait: 'assets/portraits/ophi_face.webp',
  figure: 'assets/full/full_ophi.webp',
  figureNudge: { x: -1.6, y: 11, scale: 0.85 },
  forms: [
    { name: 'Base', splash: 'assets/splash/Ophiselia.webp' }
  ],
  bio: [
    'Beneath the eternal full moon of the Sunken Archive Temple, a mortal priestess once guarded the secrets of a ruined lunar sanctum. She was bound to the Guardian Serpent that slumbered in its depths, and when the bond was sealed, the two became one. Reborn as Ophiselia, the Coiling Oracle, she now carries the serpent’s four arms and its forbidden astral magic.',
    'Older than the stones that surround her, the Guardian Serpent’s secrets flow through Ophiselia as she slithers through the ruins, answering only to those bold, or foolish, enough to trespass into her domain.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Fourfold Arcana', cost: 'Passive',
      desc: 'Each time Ophiselia hits an enemy champion with an ability, she gains a Focus stack for 5 seconds (max 4). At 4 stacks, her next ability deals bonus magic damage and extends its CC duration by 0.5s, then consumes the stacks.',
      icon: 'assets/skills/ophiselia/arcana.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Crystal Fang', cost: '55 Mana • 7s CD',
      desc: 'Fires a piercing crystal bolt in a line. It deals magic damage to enemies hit and slows the first enemy struck.',
      icon: 'assets/skills/ophiselia/fang.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Coiling Rune', cost: '65 Mana • 12s CD',
      desc: 'Places a lunar rune at a target area. After a short delay, it erupts, dealing magic damage and rooting enemies inside.',
      icon: 'assets/skills/ophiselia/rune.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Oracle’s Ward', cost: '60 Mana • 14s CD',
      desc: 'Raises a rune ward around herself, gaining a shield and knocking back nearby enemies slightly. Simple self-peel for when she gets dived.',
      icon: 'assets/skills/ophiselia/ward.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Eclipse of the Oracle', cost: '120 Mana • 100s CD',
      desc: 'Summons a large lunar rune circle at a target area. After a brief wind-up, it collapses inward, dealing heavy magic damage and stunning all enemies inside.',
      icon: 'assets/skills/ophiselia/eclipse.webp'
    }
  ]
});
