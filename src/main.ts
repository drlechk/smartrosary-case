import { caseMotion } from './case-motion.js';
import type { Language } from './guides.js';

function get<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error('Missing element ' + id);
  return node as T;
}

const language = get<HTMLSelectElement>('lang');
const params = new URLSearchParams(location.search);
const steps = [...document.querySelectorAll<HTMLElement>('.step')];
const images = [...document.querySelectorAll<HTMLImageElement>('#picture img')];
const colours = [...document.querySelectorAll<HTMLButtonElement>('#colours button')];
const variants = [...get('colours').parentElement!.querySelectorAll('p')];
const theme = get('sr-mode');
const preview = get('preview');
const track = get('track');
const assembly = get('assembly');
const views = [...assembly.querySelectorAll('button')];
function showLatch(index: number) {
  const view = views[index]!;
  images[5]!.src = 'design/' + view.dataset.view + '.png';
  images[5]!.alt = view.textContent!;
  views.forEach((v,i)=>v.setAttribute('aria-pressed',String(i===index)));
}
views.forEach((view,index)=>view.onclick=()=>showLatch(index));
const back = get<HTMLButtonElement>('back');
const next = get('next');

function chooseLanguage(): Language {
  const codes = [...language.options].map(option => option.value);
  const candidates = [params.get('lang'), ...navigator.languages];
  for (const locale of candidates) {
    const code = locale?.toLowerCase().split('-')[0];
    if (code && codes.includes(code)) return code as Language;
  }
  return 'en';
}

function setTheme(dark: boolean) {
  document.documentElement.dataset.srTheme = dark ? 'dark' : 'light';
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-pressed', String(dark));
}

let position = Math.max(0, Math.min(steps.length, parseInt(params.get('step') ?? '0', 10) || 0));
let colour = params.get('colour') === '2' ? 1 : 0;

function go(index: number) {
  position = index;
  render();
  if (get('guide').getBoundingClientRect().top < 66) get('guide').scrollIntoView();
}

function render() {
  const done = position === steps.length;
  steps.forEach((step, index) => {
    step.hidden = position !== index;
    const button = track.children[index]!;
    button.setAttribute('aria-current', position === index ? 'step' : 'false');
    button.classList.toggle('past', position > index);
    images[index]!.hidden = index !== Math.min(position, steps.length - 1);
  });
  colours.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === colour));
    variants[index]!.hidden = index !== colour;
  });
  assembly.hidden = position !== 5;
  if (position === 5) showLatch(0);
  get('counter').textContent = done ? '' : (position + 1) + ' / ' + steps.length;
  if (done || position === 7) {
    images[7]!.src = done ? 'design/case.png' : 'design/open.png';
    images[7]!.alt = done ? '' : steps[7]!.querySelector('h3')!.textContent!;
  }
  get('complete').hidden = !done;
  back.disabled = position === 0;
  next.textContent = done ? next.dataset.reset! :
    position === steps.length - 1 ? next.dataset.done! : next.dataset.next + ' →';
}

function start() {
  let mode: string | null = null;
  try { mode = localStorage.getItem('dashboard-theme'); } catch { /* Optional. */ }
  setTheme(mode ? mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  theme.onclick = () => {
    setTheme(document.documentElement.dataset.srTheme !== 'dark');
    try { localStorage.setItem('dashboard-theme', document.documentElement.dataset.srTheme!); } catch { /* Optional. */ }
  };
  language.onchange = () => {
    const url = new URL(language.value + '.html', location.href);
    url.searchParams.set('step', String(position));
    url.searchParams.set('colour', String(colour + 1));
    url.hash = location.hash;
    location.assign(url);
  };
  const moveCase = caseMotion(preview.querySelector('img')!, 'design/case.png', 'design/open.png');
  preview.onclick = () => {
    const open = preview.getAttribute('aria-pressed') !== 'true';
    preview.setAttribute('aria-pressed', String(open));
    void moveCase(open);
    preview.querySelector('span')!.textContent = open ? preview.dataset.close! : preview.dataset.open!;
  };
  colours.forEach((button, i) => button.onclick = () => { colour = i; render(); });
  steps.forEach((step, i) => {
    const button = document.createElement('button');
    button.textContent = String(i + 1);
    button.title = button.ariaLabel = step.querySelector('h3')!.innerText;
    button.onclick = () => go(i);
    track.append(button);
  });
  back.onclick = () => go(Math.max(0, position - 1));
  next.onclick = () => go((position + 1) % (steps.length + 1));
  render();
}

if (document.documentElement.hasAttribute('data-auto')) {
  location.replace(chooseLanguage() + '.html' + location.hash);
} else {
  start();
}
