import type { Step } from './writing';

// Everything that describes the site lives here. Change it here and every page follows.

// English is at /, German at /de/.
export type Lang = 'en' | 'de';
export const langs: Lang[] = ['en', 'de'];
export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));
export const url = (lang: Lang, path = '/') => (lang === 'en' ? path : `/${lang}${path}`);

export const site = {
  name: 'Johannes Westenhöfer',
  description: {
    en: 'Notes by Johannes Westenhöfer on making a game with AI, AI safety and how software work is changing.',
    de: 'Notizen von Johannes Westenhöfer: ein Spiel mit KI, KI-Sicherheit und wie sich die Arbeit an Software verändert.',
  },
};

// Shown on /impressum/ and /privacy/. `npm run build` stops while name, street, city or email is empty.
// The address isn't written here because this file is public and its history can't be taken back. It comes from the
// repository's secrets on GitHub, or from a file named .env on this computer.
export const legal = {
  name: 'Johannes Westenhöfer',
  street: import.meta.env.IMPRESSUM_STREET ?? '', // where post and legal documents reach you; a P.O. box is not enough
  city: import.meta.env.IMPRESSUM_CITY ?? '', // postcode and city
  email: 'privacy@westenhoefer.com', // this mailbox has to exist before the site goes online
  phone: import.meta.env.IMPRESSUM_PHONE ?? '', // optional
  vatId: '', // only if you have one (USt-IdNr. or W-IdNr.)
};

// The headline on the front page. How the steps work: src/writing.ts
export const opening: Record<Lang, Step[]> = {
  en: [
    { by: 'J', type: 'We’re living in the future.' },
    { by: 'A', type: ' I\u00a0think we’re ready for\u00a0it.' },
    { by: 'J', insert: 'don’t ', before: 'think' },
  ],
  de: [
    { by: 'J', type: 'Wir leben in der Zukunft.' },
    { by: 'A', type: ' Ich glaube, wir sind bereit dafür.' },
    { by: 'J', insert: 'nicht ', before: 'bereit' },
  ],
};

// A post picks one of these by its key. Every topic has a tab on the front page and on the blog page.
export const topics = {
  devlog: {
    en: {
      title: 'Game devlog',
      text: 'Worldbuilding, playtesting and what working with AI on a game is like.',
      headline: [
        { by: 'J', type: 'I’m making a game' },
        { by: 'A', type: ' in one click.' },
        { by: 'J', strike: 'in one click' },
        { by: 'J', type: ' together with AI.' },
        { by: 'A', type: ' We argue a lot.' },
      ],
    },
    de: {
      title: 'Game-Devlog',
      text: 'Weltenbau, Playtests und wie es ist, mit KI an einem Spiel zu arbeiten.',
      headline: [
        { by: 'J', type: 'Ich mache ein Spiel' },
        { by: 'A', type: ' mit einem Klick.' },
        { by: 'J', strike: 'mit einem Klick' },
        { by: 'J', type: ' zusammen mit KI.' },
        { by: 'A', type: ' Wir streiten uns oft.' },
      ],
    },
  },
  'ai-safety': {
    en: {
      title: 'AI safety',
      text: 'The risks people predicted, and the ones we are starting to see.',
      headline: [
        { by: 'A', type: 'AI safety is' },
        { by: 'A', type: ' just marketing.' },
        { by: 'J', strike: 'just marketing' },
        { by: 'J', type: ' philosophy on a deadline. Nobody knows how to control an AI smarter than us.' },
        { by: 'A', type: ' Or what to tell it if we could.' },
      ],
    },
    de: {
      title: 'KI-Sicherheit',
      text: 'Die Risiken, die vorhergesagt wurden, und die, die wir jetzt schon sehen.',
      headline: [
        { by: 'A', type: 'KI-Sicherheit ist' },
        { by: 'A', type: ' nur Marketing.' },
        { by: 'J', strike: 'nur Marketing' },
        { by: 'J', type: ' Philosophie mit Deadline. Niemand weiß, wie man eine KI steuert, die klüger ist als wir.' },
        { by: 'A', type: ' Oder was man ihr sagen sollte.' },
      ],
    },
  },
  software: {
    en: {
      title: 'Software work',
      text: 'How agentic coding changes the job of a developer.',
      headline: [
        { by: 'A', type: 'AI is a helpful tool for programmers.' },
        { by: 'J', strike: 'AI is a helpful tool for programmers' },
        { by: 'J', type: ' AI is already superhuman at programming.' },
        { by: 'A', type: ' Software engineering is next.' },
      ],
    },
    de: {
      title: 'Softwareentwicklung',
      text: 'Wie KI-Agenten die Arbeit an Software verändern.',
      headline: [
        { by: 'A', type: 'KI ist eine praktische Hilfe beim Programmieren.' },
        { by: 'J', strike: 'KI ist eine praktische Hilfe beim Programmieren' },
        { by: 'J', type: ' KI ist beim Programmieren schon übermenschlich.' },
        { by: 'A', type: ' Software Engineering ist als Nächstes dran.' },
      ],
    },
  },
  homelab: {
    en: {
      title: 'Homelab',
      text: 'Not built yet. I’m thinking about which services to run at home, for privacy and security.',
      headline: [
        { by: 'J', type: 'I have a homelab.' },
        { by: 'J', strike: 'I have a homelab' },
        { by: 'J', type: ' I’m going to build a homelab.' },
        { by: 'A', type: ' For privacy,' },
        { by: 'J', type: ' and for security, now that AI hacking is widespread.' },
      ],
    },
    de: {
      title: 'Homelab',
      text: 'Noch nicht gebaut. Ich überlege, welche Dienste ich zu Hause betreiben will, für Privatsphäre und Sicherheit.',
      headline: [
        { by: 'J', type: 'Ich habe ein Homelab.' },
        { by: 'J', strike: 'Ich habe ein Homelab' },
        { by: 'J', type: ' Ich werde mir ein Homelab bauen.' },
        { by: 'A', type: ' Für die Privatsphäre' },
        { by: 'J', type: ' und für die Sicherheit, jetzt, wo Hacking mit KI verbreitet ist.' },
      ],
    },
  },
} satisfies Record<string, Record<Lang, { title: string; text: string; headline: Step[] }>>;

export type Topic = keyof typeof topics;
export const topicKeys = Object.keys(topics) as [Topic, ...Topic[]];

// Everything else on the pages that isn't part of a post
export const words = {
  en: {
    skip: 'Skip to content',
    main: 'Main',
    language: 'Language',
    topics: 'Topics',
    latest: 'Latest posts',
    latestTab: 'Latest',
    allTab: 'All',
    all: 'All posts',
    none: 'No posts yet.',
    draft: 'Draft',
    updated: 'Updated',
    privacy: 'Privacy',
    colours: { J: 'Copper', isJ: ' is Johannes. ', A: 'Blue', isA: ' is AI. The AI typed all of it.' },
  },
  de: {
    skip: 'Zum Inhalt springen',
    main: 'Hauptmenü',
    language: 'Sprache',
    topics: 'Themen',
    latest: 'Neueste Beiträge',
    latestTab: 'Neueste',
    allTab: 'Alle',
    all: 'Alle Beiträge',
    none: 'Noch keine Beiträge.',
    draft: 'Entwurf',
    updated: 'Aktualisiert am',
    privacy: 'Datenschutz',
    colours: { J: 'Kupfer', isJ: ' ist Johannes. ', A: 'Blau', isA: ' ist KI. Getippt hat alles die KI.' },
  },
} satisfies Record<Lang, unknown>;
