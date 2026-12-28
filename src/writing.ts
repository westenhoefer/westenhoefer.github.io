// The headline on the front page is written by two people: J is Johannes (copper), A is the AI (blue).
// Each step either types text, strikes out an earlier piece, or inserts text into an earlier piece.
export type Author = 'J' | 'A';
export type Step =
  | { by: Author; type: string }
  | { by: Author; strike: string }
  | { by: Author; insert: string; before: string };

export interface Piece {
  by: Author;
  text: string;
  struck?: boolean;
}

// Which piece a strike or insert step refers to, and where in it.
export function find(pieces: Piece[], text: string) {
  const index = pieces.findIndex((piece) => !piece.struck && piece.text.includes(text));
  if (index < 0) throw new Error(`src/site.ts: no earlier text contains "${text}"`);
  return { index, at: pieces[index].text.indexOf(text) };
}

export function apply(pieces: Piece[], step: Step): Piece[] {
  if ('type' in step) return [...pieces, { by: step.by, text: step.type }];
  if ('strike' in step) {
    const { index } = find(pieces, step.strike);
    return pieces.map((piece, i) => (i === index ? { ...piece, struck: true } : piece));
  }
  const { index, at } = find(pieces, step.before);
  const { by, text } = pieces[index];
  return [
    ...pieces.slice(0, index),
    { by, text: text.slice(0, at) },
    { by: step.by, text: step.insert },
    { by, text: text.slice(at) },
    ...pieces.slice(index + 1),
  ];
}

export const finished = (steps: readonly Step[]) => steps.reduce(apply, [] as Piece[]);

// What a screen reader hears: the finished sentence without the struck parts.
export const spoken = (steps: readonly Step[]) =>
  finished(steps)
    .filter((piece) => !piece.struck)
    .map((piece) => piece.text)
    .join('')
    .trim();
