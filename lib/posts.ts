export type BlogPost = {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
};

export const posts: BlogPost[] = [
  {
    id: '1',
    title: 'Design systems are living organisms',
    author: 'Sasha Orlova',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    date: '2024-09-12',
    excerpt:
      'When teams treat a design system like a PDF, it stops serving the product. Think of it as a garden that needs pruning, compost, and regular observation.',
    content: `Component libraries age like anything organic: breakpoints shift, accessibility rules evolve, and copy tone flows with the business. A healthy system welcomes small, reversible changes and releases them weekly.\n\nThe ritual we use is simple: a tiny RFC (one pager), a paired review, and a changelog entry. Designers see it in Figma, engineers see it in Storybook, and support hears the “why” in release notes.`,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '2',
    title: 'Shipping small, shipping fast',
    author: 'Nikita Lebedev',
    authorAvatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=80',
    date: '2024-08-08',
    excerpt:
      'Large PRs hide risk and delay feedback. Here is the playbook we use for slicing work so that every deploy is boring and safe.',
    content: `Everything starts with defining the smallest observable change. That could be a feature flag, a stubbed API, or a visual skeleton. We avoid batching refactors with product work—two separate trains.\n\nBoring deploys come from habit: keep tests close to the code, document manual checks for risky flows, and celebrate deletions almost as much as shipping new screens.`,
    image: 'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '3',
    title: 'Language toggles that respect context',
    author: 'Arman Karimov',
    authorAvatar: 'https://images.unsplash.com/photo-1528892952291-009c663ce843?auto=format&fit=crop&w=200&q=80',
    date: '2024-07-02',
    excerpt:
      'Localization is not just translation. Good toggles remember user intent, keep URLs stable, and avoid jarring layout jumps.',
    content: `We keep a single source of copy per language, avoid concatenated strings, and render skeletons while dictionaries hydrate on the client. For typography, pick fonts that support your locales—no fallback roulette.\n\nWhen switching languages, preserve the route and scroll position. Subtle, but it keeps readers oriented and reduces bounce.`,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '4',
    title: 'Remote-first rituals that stick',
    author: 'Dina Bakirova',
    authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    date: '2024-05-18',
    excerpt:
      'Standups are optional, but async planning is not. Here is how we run one doc per week that anchors priorities without stealing focus.',
    content: `We open a planning doc every Monday with three prompts: what matters, what is blocked, and what we are ignoring. Comments replace meetings. Anyone can drop loom videos or screenshots; decisions are summarized at the top.\n\nThis keeps the team autonomous and still aligned. The doc becomes a lightweight logbook that leadership can skim without pinging people for updates.`,
    image: 'https://images.unsplash.com/photo-1474631245212-32dc3c8310c6?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '5',
    title: 'Why we still love writing docs',
    author: 'Marina Petrova',
    authorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    date: '2024-04-01',
    excerpt:
      'Documentation is a speed cheat: it turns tribal knowledge into searchable artifacts. The trick is to make it effortless to update.',
    content: `We treat docs as part of the Definition of Done. Every PR template asks for “What changed? How do I use it?”. Short answers beat perfect prose.\n\nDocs also drive onboarding. New teammates land in a living glossary and a handful of walkthroughs. It reduces slack pings and keeps standards findable.`,
    image: 'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=1200&q=80'
  }
];

export function getPostById(id: string) {
  return posts.find((post) => post.id === id);
}
