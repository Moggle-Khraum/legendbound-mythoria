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
  figure: 'assets/full/full_morv.webp',  // Full Body, off until you adjust/enable it
  shadow: 'coil',
  forms: [
    { name: 'Base', splash: 'assets/splash/Morvanna.webp' }
  ],
  bio: [
    'Once a daughter of the prestigious House Valthorne, renowned for its mastery of hemomancy, Morvanna was considered a disgrace to her noble bloodline, having inherited almost none of its magical gifts. Desperate to prove her worth, she joined an expedition to an ancient royal sepulchre, only to be abandoned by her companions during a sandstorm. Seeking shelter within the tomb, she slipped on the sand-slick stone and saw a gigantic crimson serpent, its jaws descending upon her. She woke inside something like an egg and escaped, crawling out gasping for air. Sticky, viscous slime clung to her, and she cleaned herself off. She was born anew, stripped of her humanity and granted unimaginable power, yet still questioning what had just happened to her.',
    'Now embracing her monstrous existence, Morvanna has made the forgotten sepulchre her second home. Rumors speak of a gigantic crimson gorgon with horns and wings that guards the tomb, its gaze turning trespassers to stone. None know the creature’s true identity, but the legend has earned her a name whispered throughout the lands: <strong>The Crimson Warden</strong>.'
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
