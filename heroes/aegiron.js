// Aegiron, the Demigod Warrior
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'aegiron',
  name: 'AEGIRON',
  title: 'The Demigod Warrior',
  role: 'Frontline - Vanguard',
  region: 'Hellenor',
  unlocked: true,
  palette: { primary: '#f5b84a', accent: '#d8b76a', glow: '#fff0c2' },
  portrait: 'assets/portraits/aegir_face.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Aegiron.webp' }
  ],
  bio: [
    'Born of a mortal line and a divine inheritance he only recently came to understand, Aegiron carries a harpe and a reflective shield into every battle. His bloodline hardens his body and sharpens his strikes, and those who face him learn that his heritage is more than a legend told in passing.',
    'For all his divine blood, Aegiron arrived too late. Some say the one he could not reach still lingers in the ruins, and that he has walked the forgotten halls ever since, searching for any answer that might bring her back. Once, long before the ruins, he was also bound to a foreign princess from a distant kingdom, though few now remember her name. Whatever bound him to the lost one, the truth is buried somewhere beneath the chains, and he has not yet stopped looking.'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Demigod’s Blood', cost: 'Passive',
      desc: 'Damaging enemy champions with basic attacks or abilities grants Bloodline stacks, increasing Aegiron’s Armor and Magic Resistance. At 3 stacks, his next Q, W, or E becomes empowered, consuming all stacks.',
      icon: 'assets/skills/demigod-warrior/blood.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Curved Slash', cost: '50 Mana • 6s CD',
      desc: 'Sweeps his harpe in a wide arc, damaging and bleeding enemies hit. Enemies struck at the center take bonus damage.<br><strong>Empowered:</strong> Performs a cross-slash. The first slash slows enemies hit, and the second deals increased physical damage.',
      icon: 'assets/skills/demigod-warrior/harpe.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Shield Bash', cost: '60 Mana • 10s CD',
      desc: 'Quickly bashes a nearby enemy with his reflective shield, dealing physical damage and briefly stunning them.<br><strong>Empowered:</strong> Raises his shield to absorb incoming damage, then releases a powerful cone-shaped shockwave, damaging and knocking back enemies. Damage absorbed increases the shockwave’s damage.',
      icon: 'assets/skills/demigod-warrior/bash.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Quickstep', cost: '40 Mana • 8s CD',
      desc: 'Dashes a short distance toward the target location.<br><strong>Empowered:</strong> Becomes invisible during the dash, allowing him to reposition without being targeted.',
      icon: 'assets/skills/demigod-warrior/quick.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'Demigod’s Prowess', cost: '120 Mana • 100s CD',
      desc: 'Unleashes his divine heritage, gaining a substantial shield, cleansing slows, and increasing crowd-control resistance. During its duration, his Q, W, and E are automatically empowered and their cooldowns are reduced. Enemy champion takedowns extend the ultimate’s duration.',
      icon: 'assets/skills/demigod-warrior/prowess.webp'
    }
  ]
});
