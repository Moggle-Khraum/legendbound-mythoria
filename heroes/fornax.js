// Fornax, the Magitech Construct
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'fornax',
  name: 'FORNAX',
  title: 'The Magitech Construct',
  role: 'Support - Tactician',
  region: 'Cogspire Foundry',
  unlocked: true,
  palette: { primary: '#5fd4ff', accent: '#c8aa6e', glow: '#d4f4ff' },
  portrait: 'assets/portraits/fornax_face.webp',
  figure: 'assets/full/full_fornax.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/fornax.webp' }
  ],
  bio: [
    'Before Fornax ever drew breath, two brilliant minds sought to create something that neither craftsmanship nor ingenuity could achieve alone. One was a master of the forge, whose hands could shape the hardest metals into extraordinary creations. The other was a master builder, an inventor whose designs pushed the boundaries of engineering and arcane technology.',
    'Together, they envisioned a guardian unlike anything the world had ever seen: a being that combined the resilience of forged steel with the brilliance of mechanical ingenuity. Their collaboration produced something extraordinary. Yet, somewhere along the way, the partnership that brought this creation to life fell apart. Whatever disagreement divided its creators was never resolved, and the two would never again work together.',
    'Fornax remained, carrying within its very construction the remnants of two extraordinary legacies. Neither creator claimed it entirely, yet both had left something unmistakably theirs within it. Now, the guardian walks its own path, fulfilling a purpose that perhaps even its creators never fully understood.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Magitech Core', cost: 'Passive',
      desc: 'When Fornax’s health falls below a threshold, he generates an energy barrier. Moving and casting abilities generate <strong>Momentum</strong>, which grants bonus Movement Speed at maximum stacks. His next successful Basic Attack consumes all <strong>Momentum</strong>, releasing a damaging shockwave around him. <strong>Momentum</strong> gradually decays when not generated.',
      icon: 'assets/skills/fornax/core.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Overhead Smash', cost: '50 Mana • 7s CD',
      desc: 'Raises his massive arms and slams the ground, dealing physical damage and knocking nearby enemies airborne.',
      icon: 'assets/skills/fornax/smash.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Seismic Punch', cost: '60 Mana • 11s CD',
      desc: 'Delivers a powerful mechanical punch, knocking the target backward. If the target collides with a wall, they take bonus damage and are briefly stunned.',
      icon: 'assets/skills/fornax/punch.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Overclock Servos', cost: '55 Mana • 12s CD',
      desc: 'Overclocks his mechanical servos, gaining bonus Attack Speed and Attack Damage for a duration. Afterwards, his servos become <strong>sluggish</strong> briefly before returning to normal.',
      icon: 'assets/skills/fornax/servo.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Core Discharge', cost: '120 Mana • 100s CD',
      desc: 'Unleashes a massive shockwave from his <strong>Magitech Core</strong>, dealing heavy damage and <strong>silencing</strong> nearby enemies. He gains bonus Armor but becomes completely <strong>immobilized</strong> during the discharge.',
      icon: 'assets/skills/fornax/discharge.webp'
    }
  ]
});
