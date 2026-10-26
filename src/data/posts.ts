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
