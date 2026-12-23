// Edit this file to change the text on your site.
// Photos go in src/photos (see the README there).

export const site = {
  name: 'Amelie Wichert',
  intro: 'What’s up! I like cool hardware projects, DJing, and making robots follow my orders. Enjoy my website!',
  messageKey: '7b2a8eb6-94ca-4ead-a118-665a9f628134', // Web3Forms key for the chat box (OK to be public)
  github: 'https://github.com/maison222',
  linkedin: 'https://www.linkedin.com/in/amelie-w-38639b411/',
}

// The About me page (/about). Add, change or delete facts here.
export const about = {
  intro: 'I love music, and I have a lot of hobbies and interests.',
  facts: [
    'Fluent in Japanese, German and English, and B1 in French',
    'I like creative, hands-on projects',
    'I was in a student council for Shibuya ward, where we started our own projects to make the city better',
  ],
  // These show after someone clicks the button
  musicButton: 'Click to know more about my music life',
  music: [
    'ABRSM Grade 7 in Violin',
    'ABRSM Grade 5 in Music Theory',
    'I also play acoustic and electric guitar, trumpet and piano for fun',
  ],
}

// Add a new project by copying one block and changing the slug.
// The slug becomes the page address: /project/vex-robotics
// photo is the file name in src/photos, without .jpg
export const projects = [
  {
    slug: 't-brick',
    title: 't-Brick',
    status: 'In progress',
    summary: 'A pocket-sized gadget that tunes your instrument and plays your music, all in one. It’s a Python app on a Raspberry Pi, in a case I made myself.',
    description: [
      't-Brick is a Python app that runs on a Raspberry Pi 3 with a 3.5-inch screen. The idea is simple: tune your instrument and listen to music, all in one. You can also download MP3s to play offline.',
      'The goal is to fit it in a pocket and keep the cost as low as possible.',
    ],
    photo: 't-brick',
    photoPosition: 'center 78%', // which part shows on the homepage
    link: null,
    linkText: '',
  },
  {
    slug: 'music-production-club',
    title: 'School Music Production Club',
    status: 'Founder',
    summary: 'A school club I started for DJing and making music. We learn to mix, record mixes and run our own events. I’m also building Lumen, a website for student musicians. It’s still under construction.',
    description: [
      'I started this club so students at my school could learn to DJ and make music together.',
      'We practice mixing, record our own mixes and run our own events.',
      'Lumen is the website I’m building to go with it. Schools will be able to show off their student musicians, and each student gets a page for their music. It’s still under construction, so the profiles are only samples for now.',
    ],
    photo: 'music',
    link: 'https://lumen-one-xi.vercel.app',
    linkText: 'Visit Lumen',
  },
  {
    slug: 'navigating-shibuya',
    title: 'Navigating Shibuya',
    status: 'Live',
    summary: 'A guide to Shibuya with a map you can tap, local events and free places to spend time. I made it as part of a student council for Shibuya ward.',
    description: [
      'I was in a student council for Shibuya ward, where we could take on our own initiatives to make the city better. This website was mine.',
      'Tap a building on the map to see what is inside and what is on.',
      'The site also lists events, free places to hang out and the key rules for visitors, in several languages.',
    ],
    photo: 'shibuya',
    photoPosition: 'top',
    link: 'https://shibuya-council.vercel.app',
    linkText: 'Visit the website',
  },
  {
    slug: 'vex-robotics',
    title: 'VEX robotics',
    status: 'Current season',
    summary: 'I compete in VEX V5 with my school team. I work on the code for our skills runs and auton.',
    description: [
      'I compete in VEX V5 Robotics with my school team. This season’s game is Override.',
      'I work on the code for skills and auton. In a skills run, the robot has 60 seconds to score as many points as it can. Auton is the part of a match where the robot drives itself, with no one on the controller.',
      'That means planning a route, coding it, watching what goes wrong and trying again.',
    ],
    photo: 'vex',
    photoPosition: 'center 100%', // which part shows on the homepage
    link: null,
    linkText: '',
  },
  {
    slug: 'gpa-calculator',
    title: 'GPA calculator',
    status: 'In progress',
    summary: 'A simple tool that helps students at my school work out their GPA.',
    description: [
      'My school already has a course planner, but no easy way to work out a GPA. This tool fills that gap.',
      'I’m still building it, so there is more to come.',
    ],
    photo: 'gpa',
    link: null,
    linkText: '',
  },
]

// The Extra page (/extra). It has no menu link right now.
export const extra = {
  title: 'Extra',
  text: ['this is the extra page!'],
}
