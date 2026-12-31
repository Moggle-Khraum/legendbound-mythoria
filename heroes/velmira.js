// Velmira, the Moonlit Fang
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'velmira',
  name: 'VELMIRA',
  title: 'The Moonlit Fang',
  role: 'Duelist - Assassin',
  region: 'TBD',
  unlocked: true,
  palette: { primary: '#9fb8e0', accent: '#c8d4ea', glow: '#dfe9ff' },
  portrait: 'assets/portraits/velm_face.webp',
  // FULL BODY (off until the image is ready). To turn it on:
  //   1. Put a square cutout in assets/full/ (for example full_velm.webp)
  //   2. Uncomment the next line and set the path
  // figure: 'assets/full/full_velm.webp',
  //
  // Placement on the altar (square image, see the altar template):
  //   figure top 3.8% from top, height 64%, feet at 65.2% from top,
  //   feet centre at 51.5% across, foot marks at 41% and 61%.
  forms: [
    { name: 'Base', splash: 'assets/splash/Velmira.webp' }
  ],
  bio: [
    'Description coming soon.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Crimson Riposte', cost: 'Passive',
      desc: 'Every 3rd basic attack or skill hit applies <strong>Severed Pulse</strong> (stacking bleed). Attacking a bleeding target from behind or flanking deals bonus critical damage and grants a brief burst of Movement Speed.',
      icon: 'assets/skills/velmira/riposte.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Twin Fang', cost: 'TBD',
      desc: 'Line skillshot. Throws both sais in a narrow arc, dealing damage and applying <strong>Severed Pulse</strong>.<br><strong>Recast:</strong> If both hit the same enemy, recasting within 3 seconds blinks her to the marked target and refunds part of the cooldown.',
      icon: 'assets/skills/velmira/twinFang.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Pronged Parry', cost: 'TBD',
      desc: 'Defensive counter. Raises her sais in a brief stance (0.75s), reducing incoming damage and parrying the next basic attack or single-target projectile, briefly disarming or slowing the attacker and empowering her next strike.',
      icon: 'assets/skills/velmira/parry.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Moonlit Leap', cost: 'TBD',
      desc: 'Targeted ground leap. Leaps over terrain toward a target location or enemy, slamming down to create a small rain-slicked slow field. Cooldown partially resets on takedowns.',
      icon: 'assets/skills/velmira/leap.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Eclipse Execution', cost: 'TBD',
      desc: 'Single-target dash. Vaults high into the moonlight, locks onto an enemy, and delivers a multi-hit sai flurry. Deals bonus execute damage scaled to missing health and <strong>Severed Pulse</strong> stacks. Scoring a kill grants brief stealth and untargetability to escape.',
      icon: 'assets/skills/velmira/eclipse.webp'
    }
  ]
});
