// Writes the headline on the front page. Choosing a topic rewrites it and shows only the posts of that topic.
import { opening, topics, type Lang, type Topic } from '../site';
import { apply, find, finished, spoken, type Author, type Piece, type Step } from '../writing';
import { setScene, shine, still } from './sky';

const SPEED: Record<Author, number> = { J: 34, A: 13 }; // milliseconds per letter

const lang = document.documentElement.lang as Lang;
const languages = document.querySelectorAll<HTMLAnchorElement>('.lang a');
const h1 = document.querySelector<HTMLHeadingElement>('.opening h1')!;
const buttons = document.querySelectorAll<HTMLButtonElement>('.opening nav button');
const views = document.querySelectorAll<HTMLElement>('[data-for]');
const cursor = document.createElement('i');
let run = 0;

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

function show(pieces: Piece[]) {
  const spans = pieces.map(({ by, text, struck }) => {
    const span = document.createElement('span');
    span.className = struck ? `${by} struck` : by;
    span.textContent = text;
    return span;
  });
  h1.replaceChildren(...spans);
  return spans;
}

async function write(steps: Step[]) {
  const me = ++run;
  const stopped = () => me !== run;
  h1.setAttribute('aria-label', spoken(steps));
  // Reserve the final height first, so nothing below the headline moves while it is written
  h1.style.minHeight = '0';
  show(finished(steps));
  h1.style.minHeight = `${h1.offsetHeight}px`;
  delete h1.dataset.waiting;
  if (still) return;

  h1.replaceChildren();
  let pieces: Piece[] = [];
  await wait(250);
  for (const step of steps) {
    if (stopped()) return;
    cursor.className = step.by;
    if ('strike' in step) {
      const { index } = find(pieces, step.strike);
      h1.querySelectorAll('span')[index].before(cursor);
      await wait(380);
      if (stopped()) return;
      pieces = apply(pieces, step);
      const spans = show(pieces);
      spans[index].before(cursor);
      shine(step.by, 1);
      await wait(450);
      if (stopped()) return;
      spans[index].after(cursor);
      continue;
    }
    let index = pieces.length;
    if ('insert' in step) {
      await wait(500);
      if (stopped()) return;
      index = find(pieces, step.before).index + 1;
    }
    pieces = apply(pieces, step);
    const span = show(pieces)[index];
    const text = span.textContent!;
    span.textContent = '';
    span.after(cursor);
    await wait('insert' in step ? 380 : 180);
    // Driven by the clock, so the speed is the same on slow and fast computers
    const start = performance.now();
    for (let done = 0; done < text.length; ) {
      if (stopped()) return;
      const next = Math.min(text.length, 1 + Math.floor((performance.now() - start) / SPEED[step.by]));
      shine(step.by, (next - done) * (step.by === 'A' ? 0.07 : 0.13));
      span.textContent = text.slice(0, (done = next));
      await wait(16);
    }
    await wait(220);
  }
  await wait(1800);
  if (!stopped()) cursor.remove();
}

function choose(topic?: Topic) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.topic === (topic ?? 'home')));
  for (const view of views) view.hidden = view.dataset.for !== (topic ?? 'home');
  setScene(topic ?? 'home');
  for (const link of languages) link.hash = topic ?? ''; // the other language opens the same topic
  write(topic ? topics[topic][lang].headline : opening[lang]);
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    const again = button.getAttribute('aria-pressed') === 'true';
    const topic = again || button.dataset.topic === 'home' ? undefined : (button.dataset.topic as Topic);
    choose(topic);
    // Keeps the topic when someone reads a post and comes back
    history.replaceState(null, '', topic ? `#${topic}` : location.pathname);
  });
}
const start = location.hash.slice(1);
choose(start in topics ? (start as Topic) : undefined);
