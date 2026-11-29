// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Subikshan',
  fullName: 'Subikshan Jayaraj',
  wordmark: 'SUBIKSHAN',
  email: 'directorsubikshan@gmail.com',
  tagline: 'I plant conflict in ink, and the lens watches it bloom.',
  heroIntro:
    'I write and direct short films end to end, from the first line of the screenplay to the final colour grade. I tell grounded Tamil stories through honest performances and cinematic restraint.',
  facts: [
    { label: 'Role', value: 'Film Director & Screenwriter' },
    { label: 'Banner', value: 'Popcorn Pictures' },
    { label: 'Directing since', value: 'June 2023' },
  ],
  // Portrait for the About page. Drop the photo at public/images/portrait.jpg
  portrait: '/images/portrait.jpg',
  portraitFallback: '/images/stick-first-look.jpg',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/subikshan_.official/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/subikshan-m-794527259' },
    { label: 'Prime Video', href: 'https://www.amazon.co.uk/Panivizhum-Iravu-Onset-Subikshan/dp/B0F19YKXDK' },
    { label: 'YouTube', href: 'https://youtu.be/F1bbPRs5QlU' },
  ],
}

// Posters shown in the tilted "Sneak peek of my works" carousel
export const carousel = [
  '/images/stick.jpg',
  '/images/panivizhum-iravu.jpg',
  '/images/ticket-to-kadhal.jpg',
  '/images/why-same-blood.jpg',
  '/images/payanam-mudivadhillai.jpg',
  '/images/enudan-aval.jpg',
  '/images/stick-first-look.jpg',
  '/images/payanam-mudivadhillai-2.jpg',
  '/images/production-3.jpg',
  '/images/pongal.jpg',
  '/images/tamil-new-year.jpg',
  '/images/ugadi.jpg',
]

export const expertise = {
  intro:
    'I build films from the page up, shaping conflict in the screenplay, guiding performances on set and finishing the picture myself in the edit and grade.',
  items: ['Direction,', 'Screenwriting,', 'Edit & Colour,', 'Poster Design.'],
}

export const projects = [
  {
    slug: 'panivizhum-iravu',
    title: 'Panivizhum Iravu',
    tamil: 'பனிவிழும் இரவு',
    category: 'Short Film',
    tag: 'Prime Video',
    poster: '/images/panivizhum-iravu.jpg',
    summary:
      'A short film I wrote and directed, released worldwide on Amazon Prime Video.',
    meta: [
      ['Role', 'Writer & Director'],
      ['Type', 'Short Film'],
      ['Banner', 'KK Productions'],
      ['Platform', 'Amazon Prime Video'],
    ],
    intro: [
      'I led the creative vision, direction and execution of Panivizhum Iravu, a short film that went on to a worldwide release on Amazon Prime Video.',
      'I oversaw the whole production: pre-production planning, on-set direction and post-production supervision, working closely with cinematography, editing and sound to keep the film cohesive.',
    ],
    sections: [
      ['Story', ['I wrote the screenplay and developed the characters with the cast, aiming for authentic, lived-in performances.']],
      ['Process', ['I coordinated each department, from Gokul’s cinematography to Andrew’s edit and Ashwath’s score and sound mix, so that every choice served a single tone.']],
      ['Release', ['The film is distributed by Beasova Entertainment, streams on Amazon Prime Video and has received positive audience reviews around the world.']],
    ],
    credits: [
      ['Written & Directed', 'Subikshan'],
      ['Music & Sound Mix', 'Ashwath'],
      ['Director of Photography', 'Gokul'],
      ['Editor', 'Andrew'],
      ['Production Design', 'Akash'],
      ['Dialogue', 'Subikshan, Rathna Prasad'],
      ['Executive Producers', 'S. Jayaraj, Subikshan'],
      ['Associate Producer', 'S. Varun Krishna'],
      ['Music Label', 'Beasova Music Group'],
      ['Distribution', 'Beasova Entertainment'],
    ],
    watch: { label: 'Watch on Prime Video', href: 'https://www.amazon.co.uk/Panivizhum-Iravu-Onset-Subikshan/dp/B0F19YKXDK' },
  },
  {
    slug: 'stick',
    title: 'Stick',
    category: 'Experimental',
    tag: 'Out now',
    poster: '/images/stick.jpg',
    gallery: ['/images/stick-first-look.jpg'],
    summary:
      'An experimental short told through a minimalist narrative and symbolic storytelling.',
    meta: [
      ['Role', 'Director, Producer & Editor'],
      ['Type', 'Experimental Short'],
      ['Banner', 'Popcorn Pictures'],
      ['Release', 'March 1'],
    ],
    intro: [
      'Stick is an experimental short film that tells its story through a minimalist narrative and symbolic imagery.',
      'I made it as a creative experiment: a simple concept seen from an unusual angle, told in images rather than dialogue.',
    ],
    sections: [
      ['Idea', ['One man, one streetlamp and a walking stick. The film carries its emotion almost entirely through visuals.']],
      ['Craft', ['I produced and edited it myself. Harish shot the film, D Star Production Studio handled the DI and J.AR. Suman scored and mixed the sound.']],
      ['Release', ['Released on the Vibe With Velaaaa YouTube channel under my banner, Popcorn Pictures.']],
    ],
    credits: [
      ['Directed & Edited', 'Subikshan'],
      ['Produced by', 'Subikshan Jayaraj'],
      ['Cast', 'Velarasan'],
      ['Cinematography', 'Harish'],
      ['Music & Sound Mix', 'J.AR. Suman'],
      ['Assistant', 'Madhana Gopal'],
      ['DI Colorist', 'D Star Production Studio'],
    ],
    youtube: 'F1bbPRs5QlU',
    watch: { label: 'Watch on YouTube', href: 'https://youtu.be/F1bbPRs5QlU' },
  },
  {
    slug: 'ticket-to-kadhal',
    title: 'Ticket to Kadhal',
    tamil: 'காதல்',
    category: 'Melodrama',
    tag: 'YouTube',
    poster: '/images/ticket-to-kadhal.jpg',
    summary:
      'An emotional melodrama about an unexpected moment between two strangers in a cinema hall.',
    meta: [
      ['Role', 'Director'],
      ['Type', 'Short Film'],
      ['Banner', 'KK Productions × Beasova Originals'],
      ['Release', 'October 2'],
    ],
    intro: [
      'Ticket to Kadhal is an emotional melodrama about an unexpected moment between two strangers.',
      'The story plays out in a single scene, using simple but cinematic visuals to tell it in a short runtime.',
    ],
    sections: [
      ['Approach', ['The film relies on minimal storytelling and clear emotion, so every look and pause had to land.']],
      ['Schedule', ['We shot the film in half a day, which took careful planning of every set-up.']],
      ['Release', ['Released on the Vibe With Velaaaa YouTube channel, where audiences responded well to its brief, impactful storytelling.']],
    ],
    credits: [
      ['Directed by', 'Subikshan'],
      ['Produced by', 'Jayaraj'],
      ['Starring', 'Shalni Rathnam, Velarasan'],
      ['Cinematography', 'Gokul'],
      ['Soundtrack', 'J.AR. Suman'],
      ['DI Colorist', 'Dstar Post Production Studio'],
      ['SFX, Dubbing & Mix', 'G2V Studio'],
    ],
    youtube: 'jHc3ScifiUk',
    watch: { label: 'Watch on YouTube', href: 'https://youtu.be/jHc3ScifiUk' },
  },
  {
    slug: 'why-same-blood',
    title: 'Why Same Blood',
    category: 'Micro Short',
    tag: 'YouTube',
    poster: '/images/why-same-blood.jpg',
    summary:
      'A two-minute micro short: an emotional melodrama between two strangers, told in a single scene.',
    meta: [
      ['Role', 'Writer & Director'],
      ['Type', 'Micro Short Film'],
      ['Runtime', '2 minutes'],
      ['Channel', 'kk Picturez'],
    ],
    intro: [
      'I wrote and directed this two-minute micro short, an emotional melodrama between two strangers.',
      'It plays out in a single scene, using shot composition and visual storytelling to carry the whole story.',
    ],
    sections: [
      ['Constraint', ['One bench, two people and two minutes. The limits shaped the storytelling.']],
      ['Schedule', ['We shot the whole film in half a day.']],
      ['Release', ['Released on YouTube, where audiences praised its concise storytelling and emotional impact.']],
    ],
    credits: [['Written & Directed', 'Subikshan']],
    youtube: 'tTQI-pOHxY4',
    watch: { label: 'Watch on YouTube', href: 'https://youtu.be/tTQI-pOHxY4' },
  },
  {
    slug: 'enudan-aval',
    title: 'Enudan Aval',
    tamil: 'என்னுடன் அவள்',
    category: 'Producer',
    tag: 'Theatrical',
    poster: '/images/enudan-aval.jpg',
    summary:
      'I produced this short to support a fellow filmmaker, and it premiered in a theatre.',
    meta: [
      ['Role', 'Producer'],
      ['Director', 'Akilesh Rajan'],
      ['Banner', 'Popcorn Pictures × Skittles Screen'],
      ['Premiere', '07 Dec 2025'],
    ],
    intro: [
      'I produced the short film Enudan Aval to support a fellow filmmaker, Akilesh Rajan.',
      'The film went through the formal distribution process and premiered at Velmurugan Theatre in Cuddalore, taking an independent project to the big screen.',
    ],
    sections: [
      ['Support', ['I coordinated production support so the director could focus on the film.']],
      ['Distribution', ['We followed the standard theatrical screening procedures for short films, from certification to booking the screen.']],
      ['Premiere', ['The film premiered on 07 December 2025 at Velmurugan Theatre, Cuddalore, and the screening was open to the public.']],
    ],
    credits: [
      ['Directed by', 'Akilesh Rajan'],
      ['Produced by', 'Akilesh Rajan, Subikshan Jayaraj'],
      ['Banners', 'Popcorn Pictures, Skittles Screen, Beasova Originals'],
    ],
  },
  {
    slug: 'payanam-mudivadhillai',
    title: 'Payanam Mudivadhillai',
    tamil: 'பயணம் முடிவதில்லை',
    category: 'In Development',
    tag: 'Upcoming',
    poster: '/images/payanam-mudivadhillai.jpg',
    gallery: ['/images/payanam-mudivadhillai-2.jpg'],
    summary: 'My next film, which I am writing and directing. The journey never ends.',
    meta: [
      ['Role', 'Writer & Director'],
      ['Type', 'Feature in Development'],
      ['Banner', 'Popcorn Pictures'],
      ['Status', 'Upcoming'],
    ],
    intro: [
      'Payanam Mudivadhillai means “the journey never ends”. It is my next project, which I am writing and directing.',
      'More updates soon.',
    ],
    sections: [],
    credits: [['Written & Directed', 'Subikshan']],
  },
]

// Shown in the logo ticker
export const banners = [
  'Popcorn Pictures',
  'KK Productions',
  'Beasova Entertainment',
  'Beasova Originals',
  'Skittles Screen',
  'Amazon Prime Video',
  'Vibe With Velaaaa',
  'kk Picturez',
  'G2V Studio',
  'D Star Studio',
]

// Masterclass certificates, shown in the stacked-card section
export const mentors = [
  {
    title: 'Certificate of Completion',
    text: 'Completed Nelson Dilipkumar’s LevelUp masterclass on filmmaking.',
    name: 'Nelson Dilipkumar',
    role: 'LevelUp Masterclass · Filmmaking',
  },
  {
    title: 'Certificate of Achievement',
    text: 'Completed DRK Kiran’s LevelUp masterclass on filmmaking and the art department.',
    name: 'DRK Kiran',
    role: 'LevelUp Masterclass · Art Department',
  },
  {
    title: 'Certificate of Completion',
    text: 'Completed Lokesh Kanagaraj’s LevelUp masterclass on filmmaking.',
    name: 'Lokesh Kanagaraj',
    role: 'LevelUp Masterclass · Filmmaking',
  },
  {
    title: 'Certificate of Completion',
    text: 'Completed Karthik Subbaraj’s LevelUp masterclass on filmmaking.',
    name: 'Karthik Subbaraj',
    role: 'LevelUp Masterclass · Filmmaking',
  },
  {
    title: 'What it covered',
    text: 'Direction, screenwriting, editing and art department design, plus the full creative and technical workflow behind a film.',
    name: 'Level-Up Filmmaking',
    role: 'Master Class Series',
  },
]

export const faqs = [
  {
    q: 'What do you offer?',
    a: 'Screenwriting, direction and post-production for short films, music videos and branded stories. I also edit and grade in DaVinci Resolve and design posters in Photoshop.',
  },
  {
    q: 'Do you collaborate on other filmmakers’ projects?',
    a: 'Yes. I produced Akilesh Rajan’s Enudan Aval through to a theatrical premiere, and I’m always open to supporting independent work I believe in.',
  },
  {
    q: 'How does a project usually start?',
    a: 'With a conversation about the story. Send me a logline or an idea by email and we’ll work out together whether it suits a short, a micro short or something bigger.',
  },
  {
    q: 'Where have your films been released?',
    a: 'Panivizhum Iravu streams on Amazon Prime Video, Enudan Aval premiered in a theatre, and Stick, Ticket to Kadhal and Why Same Blood are on YouTube.',
  },
  {
    q: 'What tools do you work with?',
    a: 'WriterDuet for screenplays, DaVinci Resolve for editing and colour, and Photoshop and Lightroom for posters and stills.',
  },
]

export const career = [
  ['Payanam Mudivadhillai', 'Writer-Director · Upcoming'],
  ['Stick', 'Director · Producer'],
  ['Enudan Aval', 'Producer · Theatrical'],
  ['Ticket to Kadhal', 'Director'],
  ['Why Same Blood', 'Writer-Director'],
  ['Panivizhum Iravu', 'Writer-Director · Prime'],
]

export const stack = [
  { name: 'DaVinci Resolve', use: 'Edit & Colour Grade', mark: 'Dv', color: '#1b6ef3' },
  { name: 'Adobe Photoshop', use: 'Posters & Design', mark: 'Ps', color: '#31a8ff' },
  { name: 'Adobe Lightroom', use: 'Stills & Look', mark: 'Lr', color: '#74c0fc' },
  { name: 'WriterDuet', use: 'Screenwriting', mark: 'W', color: '#3e9fc9' },
]

export const aboutChips = [
  'Film Director',
  'Screenwriter',
  'Since June 2023',
  'Prime Video Release',
  'Edit & Colour',
  'Poster Design',
]
