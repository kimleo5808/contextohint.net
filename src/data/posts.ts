// Blog post registry: the /blog/ index and each post page read from here.
// Newest first. Add an entry here whenever a page is added under src/pages/blog/.
export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tag: string;
  readMins: number;
  image: string;
  imageAlt: string;
}

export const posts: Post[] = [
  {
    slug: 'contexto-narutodle-green-clues',
    title: 'What a Green Clue Means in Contexto and Narutodle',
    description:
      'See why school was close to two different Contexto answers, then use a village match and a clan mismatch to pick your next Narutodle guess.',
    date: '2026-11-21',
    tag: 'Puzzle Strategy',
    readMins: 2,
    image: '/images/contexto-narutodle-village.webp',
    imageAlt: 'Woodblock-style illustration of two shinobi looking across the rooftops of a mountain village',
  },
  {
    slug: 'contexto-photo-clues',
    title: 'How to Give a Contexto Hint With a Photo',
    description:
      'Try a photo clue from Contexto puzzle #81, see how a different crop changes the guesses, and make a picture hint for your own group chat.',
    date: '2026-11-21',
    tag: 'Playing With Friends',
    readMins: 2,
    image: '/images/contexto-photo-clue-cover.webp',
    imageAlt: 'A cream-bordered photo of a wooden rolling pin on a flour-dusted worktop, laid on a green table',
  },
  {
    slug: 'contexto-fairy-tale-and-fantasy-words',
    title: 'Fairy Tale & Fantasy Words in Contexto: Every Answer From Dragon to Dream',
    description:
      'Every fairy tale, fantasy and bedtime answer in Contexto with its closest words, the story props that lost their stories, and the plot twists hiding in the data.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 10,
    image: '/images/storybook.svg',
    imageAlt: 'An open storybook: guesses on the left page warm from red to green, and the secret word, dragon, fills the right page',
  },
  {
    slug: 'contexto-word-compatibility',
    title: 'Word Compatibility in Contexto: Soulmates, Crushes & Love Triangles',
    description:
      'Which Contexto answers belong together? The soulmate pairs, the longest crush chain, the love triangles, plus every love and zodiac answer in the archive.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 11,
    image: '/images/word-match.svg',
    imageAlt: 'Two word cards, question and answer, tilted toward each other with a heart between them under the words it is a match',
  },
  {
    slug: 'contexto-nature-and-landscape-words',
    title: 'Nature & Landscape Words in Contexto: Every Answer From Beach to Galaxy',
    description:
      'Every nature and landscape answer in Contexto with its closest words, the twin pairs that solve scenery puzzles fast, and why the AI talks like a travel brochure.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 10,
    image: '/images/polaroids.svg',
    imageAlt: 'A row of instant photos whose captions warm from red to green as the guesses approach the secret word, waterfall',
  },
  {
    slug: 'contexto-people-and-job-words',
    title: 'People & Job Words in Contexto: Every Answer From Teacher to Wizard',
    description:
      'Every people and job answer in Contexto with its closest words, the root-word trick that cracks job puzzles, and the family words the game has never used.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 11,
    image: '/images/name-tags.svg',
    imageAlt: 'A row of hello-my-name-is stickers whose names warm from red to green as the guesses approach the secret word, teacher',
  },
  {
    slug: 'contexto-movie-and-tv-words',
    title: 'Movie, TV & Screen Words in Contexto: Every Answer From Film to Monsters',
    description:
      'Every movie, TV and screen answer in Contexto with its closest words, the probe guesses that open up film puzzles, and why popcorn never ranked anywhere near movie.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 10,
    image: '/images/movie-tickets.svg',
    imageAlt: 'A row of cinema tickets whose words warm from red to green as the guesses approach the secret word, movie',
  },
  {
    slug: 'contexto-speech-and-language-words',
    title: 'Speech & Language Words in Contexto: Every Answer About Talking, Writing & Listening',
    description:
      'Every speech and language answer in Contexto with its closest words, the three hub guesses that crack talking puzzles, and why the AI ranks opposites side by side.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 10,
    image: '/images/speech-bubbles.svg',
    imageAlt: 'A chain of speech bubbles whose words warm from red to green as the guesses approach the secret word, speech',
  },
  {
    slug: 'contexto-music-words',
    title: 'Music Words in Contexto: Every Music-Themed Answer & How to Solve Them',
    description:
      'Every music-themed Contexto answer in one place, with the closest words for each, the five clusters the game sorts music words into, and a route for solving music puzzles.',
    date: '2026-10-26',
    tag: 'Data Deep-Dive',
    readMins: 10,
    image: '/images/music-staff.svg',
    imageAlt: 'A musical staff whose notes are Contexto guesses, warming from red to green as they approach the secret word',
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
