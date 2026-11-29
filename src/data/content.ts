// All the content that shows up across the site lives here.
// Keeping it in one place makes it easy to add or tweak things
// without digging through component files.

export type Category =
  | 'Assistive Tech'
  | 'Dyslexia & Reading'
  | 'ADHD & Focus'
  | 'Autism & Sensory'
  | 'Vision'
  | 'Hearing'
  | 'Motor & Physical'
  | 'Memory & Cognition'
  | 'General';

export type Audience = 'Learners' | 'Educators' | 'Parents' | 'Everyone';

export type ResourceType = 'Guide' | 'Article' | 'Video' | 'Tool' | 'Checklist' | 'Course';

export interface Resource {
  id: string;
  title: string;
  blurb: string;
  category: Category;
  audience: Audience;
  type: ResourceType;
  readTime: string;
  tags: string[];
}

export interface Strategy {
  id: string;
  title: string;
  category: Category;
  summary: string;
  steps: string[];
  difficulty: 'Quick win' | 'Takes some setup' | 'Bigger project';
}

export interface Story {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  takeaway: string;
}

export const resources: Resource[] = [
  {
    id: 'r1',
    title: 'Screen Readers, Without the Scary Stuff',
    blurb:
      'A friendly intro to NVDA and VoiceOver. Covers the basic shortcuts you actually need and how to test your own stuff for accessibility.',
    category: 'Vision',
    audience: 'Everyone',
    type: 'Guide',
    readTime: '8 min',
    tags: ['screen reader', 'NVDA', 'VoiceOver', 'WCAG'],
  },
  {
    id: 'r2',
    title: 'Teaching Reading to Dyslexic Learners',
    blurb:
      'What structured literacy looks like in practice — explicit, systematic, and hands-on. Includes sample lesson sequences and decodable text picks.',
    category: 'Dyslexia & Reading',
    audience: 'Educators',
    type: 'Guide',
    readTime: '12 min',
    tags: ['phonics', 'multisensory', 'Orton-Gillingham'],
  },
  {
    id: 'r3',
    title: 'Classroom Layouts That Help Kids Focus',
    blurb:
      'Simple seating and environment tweaks that cut down distractions for students with ADHD. Before/after diagrams included.',
    category: 'ADHD & Focus',
    audience: 'Educators',
    type: 'Checklist',
    readTime: '5 min',
    tags: ['classroom design', 'sensory', 'environment'],
  },
  {
    id: 'r4',
    title: 'Picking the Right AAC Device',
    blurb:
      'A plain-English walkthrough of augmentative and alternative communication tools — from low-tech picture boards to speech-generating devices.',
    category: 'Assistive Tech',
    audience: 'Parents',
    type: 'Article',
    readTime: '10 min',
    tags: ['AAC', 'communication', 'devices'],
  },
  {
    id: 'r5',
    title: 'Visual Schedules That Actually Work',
    blurb:
      'How to make and use visual schedules that cut anxiety and build independence. Printable templates for both elementary and older students.',
    category: 'Autism & Sensory',
    audience: 'Educators',
    type: 'Tool',
    readTime: '6 min',
    tags: ['visual supports', 'routine', 'templates'],
  },
  {
    id: 'r6',
    title: 'Captions: Easier Than You Think',
    blurb:
      'Why captions help everyone (not just Deaf students), how to add them to your videos, and free tools that do most of the work for you.',
    category: 'Hearing',
    audience: 'Educators',
    type: 'Guide',
    readTime: '7 min',
    tags: ['captions', 'transcripts', 'audio'],
  },
  {
    id: 'r7',
    title: 'UDL Basics: Design Once, Reach Everyone',
    blurb:
      'A clear, jargon-free tour of Universal Design for Learning — multiple means of engagement, representation, and expression — with real classroom examples.',
    category: 'General',
    audience: 'Educators',
    type: 'Course',
    readTime: '20 min',
    tags: ['UDL', 'universal design', 'curriculum'],
  },
  {
    id: 'r8',
    title: 'Study Tricks for Tricky Memories',
    blurb:
      'Spaced repetition, chunking, and dual coding explained the simple way. Comes with printable flashcard templates built for kids who struggle with working memory.',
    category: 'Memory & Cognition',
    audience: 'Learners',
    type: 'Tool',
    readTime: '9 min',
    tags: ['study skills', 'memory', 'flashcards'],
  },
  {
    id: 'r9',
    title: 'Keyboards, Switches, and Eye Trackers',
    blurb:
      'A roundup of alternative input devices for learners with motor differences — big-key keyboards, switch interfaces, eye tracking, and on-screen keyboards.',
    category: 'Motor & Physical',
    audience: 'Parents',
    type: 'Article',
    readTime: '8 min',
    tags: ['switch access', 'adaptive tech', 'motor'],
  },
  {
    id: 'r10',
    title: 'Reading Help That Backs Itself Up',
    blurb:
      'What the research actually says about reading interventions for struggling readers, plus practical tips for small-group instruction.',
    category: 'Dyslexia & Reading',
    audience: 'Educators',
    type: 'Article',
    readTime: '14 min',
    tags: ['reading', 'intervention', 'research'],
  },
  {
    id: 'r11',
    title: 'The 5-Minute Sensory Break Menu',
    blurb:
      'A ready-to-print menu of short sensory activities — movement, calming, and heavy work — with how long each takes and how much space you need.',
    category: 'Autism & Sensory',
    audience: 'Educators',
    type: 'Tool',
    readTime: '4 min',
    tags: ['sensory breaks', 'regulation', 'movement'],
  },
  {
    id: 'r12',
    title: 'Is Your Stuff Readable? Check It Free',
    blurb:
      'A hands-on walkthrough of free contrast-checking tools so you can make sure your slides, worksheets, and digital materials are easy to see.',
    category: 'Vision',
    audience: 'Everyone',
    type: 'Video',
    readTime: '11 min',
    tags: ['contrast', 'WCAG', 'design'],
  },
];

export const strategies: Strategy[] = [
  {
    id: 's1',
    title: 'Say It Three Ways',
    category: 'General',
    summary:
      'Give the same info as text, audio, and pictures so every kid can get it through their strongest channel.',
    steps: [
      'Record a quick audio version of your written instructions.',
      'Add a simple diagram or icon next to text directions.',
      'Let students pick how they want to take it in — read, listen, or watch.',
      'Keep the actual content the same across all three.',
    ],
    difficulty: 'Quick win',
  },
  {
    id: 's2',
    title: 'Break Lessons into 10-Minute Chunks',
    category: 'ADHD & Focus',
    summary:
      'Split longer lessons into short segments with a clear activity switch between each one to keep attention from fading.',
    steps: [
      'Change things up every 10 minutes — talk, then write, then discuss.',
      'Give a one-line goal at the start of each chunk.',
      'Sneak in a 60-second stretch or breathing break between segments.',
      'Wrap up with a quick recap, not new material.',
    ],
    difficulty: 'Quick win',
  },
  {
    id: 's3',
    title: 'Pre-Teach the Tricky Words',
    category: 'Dyslexia & Reading',
    summary:
      'Introduce the hard vocabulary with definitions, pictures, and pronunciation before kids meet it in a text.',
    steps: [
      'Pick 5 to 8 key words from the lesson you are about to teach.',
      'Make a quick vocab card for each — word, image, simple definition.',
      'Say each word out loud together and practice pronunciation.',
      'Point to the cards when the words come up in the lesson.',
    ],
    difficulty: 'Takes some setup',
  },
  {
    id: 's4',
    title: 'Offer Sensory Breaks Before They Need Them',
    category: 'Autism & Sensory',
    summary:
      'Build short sensory breaks into the schedule at predictable times, instead of waiting for a student to hit overload.',
    steps: [
      'Find two calm spots in your room.',
      'Post a visual menu of break options — stretch, squeeze, breathe.',
      'Offer breaks at set times, like mid-morning and after lunch.',
      'Let any student take one — no diagnosis or permission needed.',
    ],
    difficulty: 'Takes some setup',
  },
  {
    id: 's5',
    title: 'Write Alt Text That Actually Helps',
    category: 'Vision',
    summary:
      'Write short, meaningful alt text so screen-reader users get the same info as everyone else.',
    steps: [
      'Describe what the image is doing, not every detail in it.',
      'Keep it under about 125 characters when you can.',
      'If an image is just decorative, use empty alt text (alt="").',
      'Read your alt text out loud — does it make sense on its own?',
    ],
    difficulty: 'Quick win',
  },
  {
    id: 's6',
    title: 'Turn On Captions. Just Do It.',
    category: 'Hearing',
    summary:
      'Switch on live captions in your presentation tool and add them to any recorded video. It takes two minutes and helps everyone.',
    steps: [
      'Turn on built-in captions in PowerPoint or Google Slides.',
      'Run recorded videos through a free auto-captioner, then fix the mistakes.',
      'Drop a written transcript link for longer videos.',
      'Check that captions do not cover up important visuals.',
    ],
    difficulty: 'Takes some setup',
  },
];

export const stories: Story[] = [
  {
    id: 'st1',
    name: 'Amara',
    role: '5th grade teacher',
    location: 'Nairobi, Kenya',
    quote:
      'I started recording audio of every reading assignment. Three kids who never said a word in class started leading discussions. One small change and I heard voices I had been missing the whole time.',
    takeaway: 'Audio readings got quiet students talking.',
  },
  {
    id: 'st2',
    name: 'Diego',
    role: 'High school student',
    location: 'Bogotá, Colombia',
    quote:
      'My teacher let me use a wobble stool and stand when I needed to. I used to get sent out for fidgeting. Now I actually focus and my grades went way up.',
    takeaway: 'A wobble stool turned fidgeting into focus.',
  },
  {
    id: 'st3',
    name: 'Priya',
    role: 'Mom of two',
    location: 'Mumbai, India',
    quote:
      'The visual schedule template gave my son a routine he could see and predict. The morning meltdowns basically stopped within a month. I wish we had tried it sooner.',
    takeaway: 'Visual schedules calmed the morning rush in a month.',
  },
  {
    id: 'st4',
    name: 'Liam',
    role: 'University lecturer',
    location: 'Dublin, Ireland',
    quote:
      'I thought captions were just for a few students. Then my whole class did better on exams, especially the ones speaking English as a second language. Now I would not teach without them.',
    takeaway: 'Captions lifted scores for the whole class.',
  },
  {
    id: 'st5',
    name: 'Fatima',
    role: 'Learning support lead',
    location: 'Cairo, Egypt',
    quote:
      'We stopped asking what is wrong with this student and started asking what is wrong with how we designed the lesson. That one question changed our entire school.',
    takeaway: 'Asking the right question changed a whole school.',
  },
];

export const categories: { name: Category; icon: string; blurb: string }[] = [
  {
    name: 'Assistive Tech',
    icon: 'Cpu',
    blurb: 'Devices and software that bridge the gap.',
  },
  {
    name: 'Dyslexia & Reading',
    icon: 'BookOpen',
    blurb: 'Structured, hands-on literacy support.',
  },
  {
    name: 'ADHD & Focus',
    icon: 'Target',
    blurb: 'Attention, movement, and room design.',
  },
  {
    name: 'Autism & Sensory',
    icon: 'Puzzle',
    blurb: 'Predictability, regulation, and sensory tools.',
  },
  {
    name: 'Vision',
    icon: 'Eye',
    blurb: 'Screen readers, contrast, and audio options.',
  },
  {
    name: 'Hearing',
    icon: 'Ear',
    blurb: 'Captions, transcripts, and visual cues.',
  },
  {
    name: 'Motor & Physical',
    icon: 'Hand',
    blurb: 'Adaptive input devices and flexible spaces.',
  },
  {
    name: 'Memory & Cognition',
    icon: 'Brain',
    blurb: 'Chunking, spacing, and memory scaffolds.',
  },
  {
    name: 'General',
    icon: 'Users',
    blurb: 'Universal Design for Learning basics.',
  },
];

export const audienceOptions: Audience[] = ['Everyone', 'Learners', 'Educators', 'Parents'];
export const resourceTypeOptions: ResourceType[] = [
  'Guide',
  'Article',
  'Video',
  'Tool',
  'Checklist',
  'Course',
];
