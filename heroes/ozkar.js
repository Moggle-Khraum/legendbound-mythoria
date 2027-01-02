// Ozkar, the Artificer
window.HEROES = window.HEROES || [];
window.HEROES.push({
  id: 'ozkar',
  name: 'OZKAR',
  title: 'The Artificer',
  role: 'Mage - Tactician',
  region: 'Brasswind Atelier',
  unlocked: true,
  palette: { primary: '#f0a84a', accent: '#c8aa6e', glow: '#ffe2a8' },
  portrait: 'assets/portraits/oz_face.webp',
  figure: 'assets/full/full_ozkar.webp',
  forms: [
    { name: 'Base', splash: 'assets/splash/Ozkar.webp' }
  ],
  bio: [
    'Once a brilliant but eccentric inventor, Ozkar dedicated his life to uncovering the secrets of magic and machinery. Refusing to accept the limitations of conventional spellcraft, he sought to merge arcane energy with mechanical ingenuity, creating inventions capable of fighting, protecting, and thinking beyond their original purpose.',
    'His greatest achievement, the <strong>MAGNUM OPUS</strong>, is a revolutionary device that allows him to instantly reconfigure and enhance his creations. Armed with an arsenal of automated machines, <strong>Gearbot Drones</strong>, and experimental arcane weapons, Ozkar now ventures across the world in search of new discoveries.',
    'To Ozkar, every battlefield is a laboratory, every enemy is an experiment, and every failure is simply another step toward his next great invention.',
    '<em>“Eureka! Oh, this is going to be magnificent!”</em>'
  ],
  skills: [
    {
      key: 'P', slot: 'Passive', name: 'Eureka!', cost: 'Passive',
      desc: 'Gains 1% Cooldown Reduction for every 6 Intelligence, up to a maximum of 30%. Additionally, he gains 10% bonus Movement Speed while near his deployed <strong>Gadgets</strong>.',
      icon: 'assets/skills/ozkar/eureka.webp'
    },
    {
      key: 'Q', slot: 'Skill I', name: 'Arcane Prismatic Beam', cost: '50 Mana • 7s CD',
      desc: 'Fires a concentrated magical laser beam in a straight line, dealing magic damage to enemies in its path.<br><strong>Empowered:</strong> The beam gains increased magic damage, greater range, and the ability to bounce between nearby enemies, hitting multiple targets.',
      icon: 'assets/skills/ozkar/beam.webp'
    },
    {
      key: 'W', slot: 'Skill II', name: 'Pocket Mobile Shield', cost: '60 Mana • 11s CD',
      desc: 'Deploys a compact protective device onto an allied champion, granting them a shield that absorbs incoming physical and magical damage for a duration.<br><strong>Empowered:</strong> The shield gains increased strength and duration.',
      icon: 'assets/skills/ozkar/shield.webp'
    },
    {
      key: 'E', slot: 'Skill III', name: 'Modular Gearbot Factory', cost: '55 Mana • 12s CD',
      desc: 'Throws a compact modular device toward a target area, deploying a temporary factory that produces an automated turret and three <strong>Gearbot Drones</strong> to fight nearby enemies. The factory is immune to all damage except Basic Attacks and turret attacks. The <strong>Gearbot Drones</strong> remain active longer than the factory.<br><strong>Empowered:</strong> The factory’s turret and <strong>Gearbot Drones</strong> gain increased Basic Attack damage.',
      icon: 'assets/skills/ozkar/factory.webp'
    },
    {
      key: 'R', slot: 'Ultimate', name: 'MAGNUM OPUS!!!', cost: '120 Mana • 100s CD',
      desc: 'Resets the cooldowns of his basic abilities and empowers all three.<br>• <strong>Arcane Prismatic Beam:</strong> Gains increased damage, range, and bouncing capabilities.<br>• <strong>Pocket Mobile Shield:</strong> Grants a stronger shield that lasts longer.<br>• <strong>Modular Gearbot Factory:</strong> Its turret and <strong>Gearbot Drones</strong> deal increased Basic Attack damage.<br>Each ability retains its empowerment until it has been cast once. After all three empowered abilities have been used, they return to their normal state.',
      icon: 'assets/skills/ozkar/magnum-opus.webp'
    }
  ]
});
