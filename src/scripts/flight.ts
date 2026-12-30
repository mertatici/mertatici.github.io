// Drives the opening flight from scroll. The 3D scene is loaded only when the page is live (see Hero.astro).
import { flightRoute as stops } from '../i18n/content';
import { N, DESCENT_END, ROUTE_END, clamp, distance, moment } from './flight-timeline';

const root = document.querySelector<HTMLElement>('[data-flight]');
if (root && document.documentElement.classList.contains('flight-live')) start(root).catch((err) => {
  // No WebGL context or a texture failed: fall back to the still map.
  console.error(err);
  document.documentElement.classList.remove('flight-live');
  dispatchEvent(new Event('resize'));
});

async function start(root: HTMLElement) {
  const $ = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-f="${name}"]`)!;
  const stage = $('stage'), intro = $('intro'), cabin = $('cabin'), hole = $('hole'), panel = $('panel'), num = $('num'), unit = $('unit'), to = $('to'), km = $('km');
  const tags = [...$('labels').children] as HTMLElement[], items = [...$('list').children] as HTMLElement[];
  const lang = document.documentElement.lang, { city, cities } = root.dataset;

  if (document.readyState !== 'complete') await new Promise((ok) => addEventListener('load', ok, { once: true }));
  const { createFlight } = await import('./flight-scene');
  const scene = await createFlight($<HTMLCanvasElement>('canvas'));

  let p = -1, last = -1, visible = true;
  const resize = () => scene.resize(stage.clientWidth, stage.clientHeight);
  const target = () => clamp(-root.getBoundingClientRect().top / (root.offsetHeight - stage.clientHeight));

  function overlay(p: number, shown: number, on: boolean) {
    const left = 1 - clamp(p / 0.1), z = clamp((p - 0.01) / 0.2);
    intro.style.opacity = String(left);
    intro.style.visibility = left ? 'visible' : 'hidden';
    hole.style.transform = `scale(${1 + z * z * 7})`;
    cabin.style.visibility = z < 1 ? 'visible' : 'hidden';
    const panelOp = clamp((p - DESCENT_END + 0.03) / 0.03);
    panel.style.opacity = String(panelOp);
    panel.classList.toggle('is-clickable', panelOp > 0.4);

    if (shown !== last) {
      last = shown;
      num.textContent = String(shown + 1);
      unit.textContent = (shown ? cities : city) ?? '';
      to.textContent = stops[shown].name;
      km.textContent = Math.round(distance[shown]).toLocaleString(lang);
      items.forEach((e, i) => e.classList.toggle('in', i <= shown));
      panel.classList.toggle('first', shown === 0);
      panel.classList.toggle('done', shown === N - 1);
    }

    // Reveal and enable each city pin only after the plane reaches that stop.
    tags.forEach((e, i) => {
      const show = on && i <= shown;
      e.classList.toggle('is-live', show);
      e.style.opacity = show ? '1' : '0';
      if (!show) return;
      const [x, y] = scene.at(i);
      e.classList.toggle('on', i === shown && p < ROUTE_END);
      e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
  }
  const header = (over: boolean) => document.documentElement.classList.toggle('in-flight', over);
  function frame(now: number) {
    if (!visible) return header(false);
    const g = target();
    p = p < 0 || Math.abs(g - p) < 0.00005 ? g : p + (g - p) * 0.16;
    const m = moment(p);
    scene.draw(m, now / 1000);
    overlay(p, m.shown, m.on);
    header(p > 0.1 && root.getBoundingClientRect().bottom > 60);
    requestAnimationFrame(frame);
  }

  resize();
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(frame); }).observe(root);
  requestAnimationFrame(frame);
  requestAnimationFrame(() => root.classList.add('is-ready'));
}
