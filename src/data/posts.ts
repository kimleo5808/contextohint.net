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
