// Drives the opening flight from scroll. The 3D scene is loaded only when the page is live (see Hero.astro).
import { flightRoute as stops } from '../i18n/content';
import { N, DESCENT_END, ROUTE_END, clamp, mix, ease, distance, moment } from './flight-timeline';

const root = document.querySelector<HTMLElement>('[data-flight]');
if (root && document.documentElement.classList.contains('flight-live')) start(root).catch((err) => {
  // No WebGL context or a texture failed: fall back to the still map.
  console.error(err);
  document.documentElement.classList.remove('flight-live');
  dispatchEvent(new Event('resize'));
});

type Pt = [number, number];
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

async function start(root: HTMLElement) {
  const $ = <T extends Element>(name: string) => root.querySelector<T>(`[data-f="${name}"]`)!;
  const stage = $<HTMLElement>('stage'), intro = $<HTMLElement>('intro'), cabin = $<HTMLElement>('cabin'), hole = $<HTMLElement>('hole');
  const panel = $<HTMLElement>('panel'), num = $<HTMLElement>('num'), unit = $<HTMLElement>('unit'), to = $<HTMLElement>('to'), km = $<HTMLElement>('km');
  const runway = $<HTMLElement>('runway'), takeoffSvg = $<SVGSVGElement>('takeoff'), trail = $<SVGPathElement>('trail'), jet = $<SVGGElement>('jet');
  const tags = [...$<HTMLElement>('labels').children] as HTMLElement[], items = [...$<HTMLElement>('list').children] as HTMLElement[];
  const lang = document.documentElement.lang, { city, cities } = root.dataset;

  // Measure runway bar -> cabin window flight curve in stage coordinates
  let P0: Pt = [120, 520], P1: Pt = [120, 390], P2: Pt = [560, 260], P3: Pt = [920, 410];
  function measureTakeoff() {
    const sr = stage.getBoundingClientRect();
    if (!sr.width || !sr.height) return;
    takeoffSvg.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);

    const prevT = hole.style.transform;
    hole.style.transform = 'none';
    const rr = runway.getBoundingClientRect();
    const hr = hole.getBoundingClientRect();
    hole.style.transform = prevT;

    // Start right on the vertical "Kaydır, havalanalım" bar, nose pointing straight up along the bar
    const sx = rr.left - sr.left + rr.width / 2;
    const sy = rr.top - sr.top + rr.height * 0.78;
    const ex = hr.left - sr.left + hr.width * 0.5;
    const ey = hr.top - sr.top + hr.height * 0.48;

    const lift = Math.max(95, Math.min(210, sr.height * 0.23));
    const dx = ex - sx;
    P0 = [sx, sy];
    P1 = [sx, sy - lift];
    P2 = [sx + dx * 0.56, Math.min(sy - lift * 1.05, ey - lift * 0.55)];
    P3 = [ex, ey];
  }

  if (document.readyState !== 'complete') await new Promise((ok) => addEventListener('load', ok, { once: true }));
  const { createFlight } = await import('./flight-scene');
  const scene = await createFlight($<HTMLCanvasElement>('canvas'));

  let p = -1, last = -1, visible = true;
  const resize = () => {
    scene.resize(stage.clientWidth, stage.clientHeight);
    measureTakeoff();
  };
  const target = () => clamp(-root.getBoundingClientRect().top / (root.offsetHeight - stage.clientHeight));

  function overlay(p: number, shown: number, on: boolean, nowSec: number) {
    // 1. Plane launches off the "Kaydır, havalanalım" bar (p: 0 -> 0.145) and flies into the cabin window
    const flyRaw = clamp(p / 0.145);
    const flyT = ease(flyRaw);

    const left = 1 - clamp((p - 0.045) / 0.095);
    const z = clamp((p - 0.085) / 0.18);

    intro.style.opacity = String(left);
    intro.style.visibility = left > 0.005 ? 'visible' : 'hidden';
    hole.style.transform = `scale(${1 + z * z * 7})`;
    cabin.style.visibility = z < 1 ? 'visible' : 'hidden';

    if (p < 0.2) {
      takeoffSvg.style.visibility = 'visible';
      // De Casteljau split at flyT gives exact plane position S, tangent (B2 - B1), and sub-curve P0..S
      const A1 = lerpPt(P0, P1, flyT), A2 = lerpPt(P1, P2, flyT), A3 = lerpPt(P2, P3, flyT);
      const B1 = lerpPt(A1, A2, flyT), B2 = lerpPt(A2, A3, flyT);
      const S = lerpPt(B1, B2, flyT);

      const tx = B2[0] - B1[0], ty = B2[1] - B1[1];
      const angleDeg = (tx * tx + ty * ty > 0.001) ? (Math.atan2(ty, tx) * 180) / Math.PI : -90;
      const idleBob = (1 - clamp(p / 0.015)) * Math.sin(nowSec * 3.2) * 3.5;

      const enterWin = clamp((flyRaw - 0.68) / 0.32);
      const jetScale = mix(0.86, 1.18, Math.sin(Math.PI * Math.min(flyT, 0.75))) * mix(1, 0.32, enterWin * enterWin);
      const jetOp = 1 - clamp((p - 0.128) / 0.035);

      jet.style.opacity = String(jetOp);
      jet.setAttribute('transform', `translate(${S[0].toFixed(1)} ${(S[1] - idleBob).toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${jetScale.toFixed(3)})`);

      if (flyT > 0.008) {
        trail.setAttribute('d', `M ${P0[0].toFixed(1)} ${P0[1].toFixed(1)} C ${A1[0].toFixed(1)} ${A1[1].toFixed(1)}, ${B1[0].toFixed(1)} ${B1[1].toFixed(1)}, ${S[0].toFixed(1)} ${S[1].toFixed(1)}`);
        trail.style.opacity = String(clamp(p / 0.016) * (1 - clamp((p - 0.115) / 0.05)) * 0.78);
      } else {
        trail.style.opacity = '0';
      }
    } else {
      takeoffSvg.style.visibility = 'hidden';
    }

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
    const nowSec = now / 1000;
    scene.draw(m, nowSec);
    overlay(p, m.shown, m.on, nowSec);
    header(p > 0.1 && root.getBoundingClientRect().bottom > 60);
    requestAnimationFrame(frame);
  }

  resize();
  setTimeout(measureTakeoff, 600);
  setTimeout(measureTakeoff, 1400);
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(frame); }).observe(root);
  requestAnimationFrame(frame);
  requestAnimationFrame(() => root.classList.add('is-ready'));
}
