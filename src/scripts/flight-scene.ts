// The opening flight: three.js globe -> Türkiye, with a plane drawing the route. Loaded on demand by flight.ts.
import * as T from 'three';
import { flightRoute as stops } from '../i18n/content';
import { N, DESCENT_END, clamp, mix, ease, along, type Moment } from './flight-timeline';
import worldSm from '../assets/flight/world.webp?url';
import worldLg from '../assets/flight/world-lg.webp?url';
import trSm from '../assets/flight/turkiye.webp?url';
import trLg from '../assets/flight/turkiye-lg.webp?url';
import heightUrl from '../assets/flight/height.webp?url';
import maskUrl from '../assets/flight/mask.webp?url';

const RAD = Math.PI / 180, R = 100;
const V = (lon: number, lat: number, r = R) => new T.Vector3(Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.sin(lat * RAD), -Math.cos(lat * RAD) * Math.sin(lon * RAD)).multiplyScalar(r);
const BOX = [14, 54, 28, 50]; // lon/lat box covered by the detailed Türkiye texture
const SMALL = 760;

function patchGeo(nx: number, ny: number, lift: number) {
  const g = new T.BufferGeometry(), P: number[] = [], uv: number[] = [], ix: number[] = [], [a, b, c, d] = BOX;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const lo = mix(a, b, i / nx), la = mix(c, d, j / ny); P.push(...V(lo, la, R + lift)); uv.push(i / nx, j / ny);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; ix.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(ix); g.computeVertexNormals(); return g;
}
const VERT = `varying vec2 vU;varying vec3 vP;uniform sampler2D hm;uniform float ex;
void main(){vU=uv;vec3 q=position;
#ifdef PATCH
q+=normalize(q)*texture2D(hm,uv).r*ex;
#endif
vP=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`;
const FRAG = `varying vec2 vU;varying vec3 vP;uniform sampler2D day,tm;uniform vec3 sun,haze;uniform float hz,amb,fo,hd;
void main(){vec3 n=normalize(vP),v=normalize(cameraPosition-vP);float s=dot(n,sun);vec3 d=texture2D(day,vU).rgb;
float k=smoothstep(-.1,.3,s);
vec3 c=d*(amb+1.2*pow(max(s,0.),.6))*mix(.12,1.,k);
c+=d*vec3(1.,.5,.26)*exp(-pow((s-.04)/.11,2.))*.45;
float sea=smoothstep(.02,.12,d.b-d.r);vec3 h=normalize(sun+v);c+=sea*pow(max(dot(n,h),0.),60.)*vec3(1.,.72,.5)*.35*k;
float f=pow(1.-max(dot(n,v),0.),3.2);c+=f*mix(vec3(.05,.12,.16),vec3(.42,.72,.78),k)*.85*(1.-hz);
float tr=0.;
#ifdef PATCH
tr=texture2D(tm,vU).r;
#endif
c=mix(c,mix(vec3(dot(c,vec3(.3,.55,.15))),c,.55)*vec3(.34,.40,.42),fo*(1.-tr));c+=fo*vec3(1.,.72,.5)*smoothstep(0.,.5,tr)*smoothstep(1.,.5,tr)*.55;
c=mix(c,haze,hz*(1.-exp(-pow(distance(cameraPosition,vP)/hd,2.2))));
float a=1.;
#ifdef PATCH
vec2 e=min(vU,1.-vU);a=smoothstep(0.,.1,min(e.x*1.4,e.y));
#endif
gl_FragColor=vec4(c,a);}`;
function halo(col: string, pow: number, k: number) {
  return new T.Mesh(new T.SphereGeometry(R * 1.12, 96, 48), new T.ShaderMaterial({
    side: T.BackSide, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, uniforms: { sun: { value: new T.Vector3() }, c: { value: new T.Color(col).convertLinearToSRGB() } },
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform vec3 sun,c;void main(){vec3 v=normalize(p-cameraPosition);float b=length(cross(cameraPosition,v));float a=pow(clamp(1.-(b-${R}.)/${(R * 0.12).toFixed(1)},0.,1.),${pow.toFixed(1)});float s=dot(normalize(p),sun);vec3 q=mix(vec3(1.,.45,.2),c,smoothstep(-.05,.45,s));gl_FragColor=vec4(q*a*${k.toFixed(2)}*smoothstep(-.45,.25,s),1.);}`,
  }));
}
function arcs(lift: number[], rad: number, mat: T.Material) {
  const group = new T.Group(), tubes: T.Mesh[] = [];
  for (let i = 0; i < N - 1; i++) {
    const a = stops[i], b = stops[i + 1], q: T.Vector3[] = [], L = Math.hypot(a.lon - b.lon, a.lat - b.lat);
    for (let j = 0; j <= 24; j++) { const k = j / 24; q.push(V(mix(a.lon, b.lon, k), mix(a.lat, b.lat, k), R + lift[0] + Math.sin(Math.PI * k) * lift[1] * Math.min(L, 8) / 5)); }
    const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q), 48, rad * (innerWidth < 760 ? 2.4 : 1), 6), mat); tubes.push(m); group.add(m);
  }
  const upto = (u: number) => tubes.forEach((m, i) => { const k = clamp(u - i); m.visible = k > 0; m.geometry.setDrawRange(0, Math.floor(48 * k) * 36); });
  return { group, upto };
}
function look(cam: T.PerspectiveCamera, lon: number, lat: number, dist: number, tilt: number, bear: number, r = R) {
  const p = V(lon, lat, r), U = p.clone().normalize(), E = new T.Vector3(-Math.sin(lon * RAD), 0, -Math.cos(lon * RAD)), Nn = U.clone().cross(E);
  const h = Nn.multiplyScalar(Math.cos(bear * RAD)).addScaledVector(E, Math.sin(bear * RAD)), s = Math.sin(tilt * RAD), c = Math.cos(tilt * RAD);
  cam.position.copy(p).addScaledVector(h, -s * dist).addScaledVector(U, c * dist);
  cam.up.copy(h).multiplyScalar(c).addScaledVector(U, s); cam.lookAt(p);
}
function plane() {
  const g = new T.Group(), w = new T.MeshStandardMaterial({ color: '#fffaf0', roughness: 0.45, side: T.DoubleSide }), o = new T.MeshStandardMaterial({ color: '#e07a4f', roughness: 0.5, side: T.DoubleSide });
  const pts = [[0, -1], [0.05, -0.97], [0.1, -0.86], [0.125, -0.65], [0.125, 0.35], [0.09, 0.7], [0.04, 0.95], [0, 1]].map(([x, y]) => new T.Vector2(x, y));
  const b = new T.Mesh(new T.LatheGeometry(pts, 24), w); b.rotation.x = Math.PI / 2; g.add(b); // burun -z
  const fin = (p: number[][], d: number, m: T.Material) => { const s = new T.Mesh(new T.ExtrudeGeometry(new T.Shape(p.map(([x, y]) => new T.Vector2(x, y))), { depth: d, bevelEnabled: false }), m); g.add(s); return s; };
  for (const k of [1, -1]) {
    fin([[0, -0.28], [k * 1.02, 0.3], [k * 1.02, 0.42], [0, 0.2]], 0.025, w).rotation.x = Math.PI / 2;
    fin([[k * 0.94, 0.26], [k * 1.03, 0.31], [k * 1.03, 0.42], [k * 0.94, 0.4]], 0.035, o).rotation.x = Math.PI / 2;
    fin([[0, 0.66], [k * 0.4, 0.88], [k * 0.4, 0.96], [0, 0.88]], 0.02, o).rotation.x = Math.PI / 2;
    const e = new T.Mesh(new T.CylinderGeometry(0.055, 0.045, 0.24, 16), o); e.rotation.x = Math.PI / 2; e.position.set(k * 0.38, -0.085, -0.06); g.add(e);
  }
  const t = fin([[-0.6, 0.06], [-0.86, 0.42], [-0.98, 0.42], [-0.92, 0.04]], 0.03, o); t.rotation.y = Math.PI / 2; t.position.x = -0.015;
  return g;
}
function puff() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  for (let i = 0; i < 26; i++) { const a = Math.random() * 6.3, r = Math.random() * 30, x = 64 + Math.cos(a) * r * 1.2, y = 68 + Math.sin(a) * r * 0.55, s = 14 + Math.random() * 16, q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, '#ffffff66'); q.addColorStop(1, '#ffffff00'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}

const fitDist = (fov: number, wide: number, max: number, aspect: number) => Math.min(max, wide / (2 * Math.tan((fov * RAD) / 2) * aspect));

export async function createFlight(canvas: HTMLCanvasElement) {
  const phone = innerWidth < SMALL;
  const load = (u: string) => new T.TextureLoader().loadAsync(u).then((t) => { t.anisotropy = 8; t.colorSpace = T.NoColorSpace; return t; });
  const [world, tr, height, mask] = await Promise.all([phone ? worldSm : worldLg, phone ? trSm : trLg, heightUrl, maskUrl].map(load));
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, 0.3, 1500);
  let W = 1, H = 1;

  const uni = {
    sun: { value: V(75, 22, 1) }, haze: { value: new T.Color('#e9d6c0').convertLinearToSRGB() }, hz: { value: 0 }, hd: { value: 70 },
    amb: { value: 0.3 }, hm: { value: height }, ex: { value: 0.62 }, tm: { value: mask }, fo: { value: 0 },
  };
  scene.add(new T.Mesh(new T.SphereGeometry(R, 256, 128), new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...uni, day: { value: world } } })));
  const land = new T.Mesh(phone ? patchGeo(360, 198, 0.06) : patchGeo(640, 352, 0.06), new T.ShaderMaterial({ defines: { PATCH: 1 }, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...uni, day: { value: tr } }, transparent: true }));
  land.renderOrder = 1; scene.add(land);
  const ha = halo('#a9d8de', 2.6, 0.42); ha.material.uniforms.sun.value.copy(V(60, 24, 1)); scene.add(ha);
  scene.add(new T.HemisphereLight('#ffffff', '#8a7358', 2));
  const key = new T.DirectionalLight('#ffe2c0', 2.6); key.position.copy(V(70, 50, 200)); scene.add(key);

  const pl = plane(), holder = new T.Group(); holder.add(pl); scene.add(holder);
  const LIFT = [0.42, 1.5], route = arcs(LIFT, phone ? 0.085 : 0.05, new T.MeshBasicMaterial({ color: '#fff3e6', transparent: true, opacity: 0.95 })); scene.add(route.group);

  // clouds frame Türkiye and never cover it; seeded so the sky is the same on every visit
  const pf = puff(), clouds: T.Sprite[] = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 150; i++) { const m = new T.SpriteMaterial({ map: pf, transparent: true, depthWrite: false, color: '#fff7ee' }), s = new T.Sprite(m), k = 1 + rnd() * 1.9; s.scale.set(k * 1.7, k, 1); let lo, la; do { lo = 17 + rnd() * 36; la = 30 + rnd() * 17; } while (lo > 24.5 && lo < 46.5 && la > 35.2 && la < 42.8); s.position.copy(V(lo, la, R + 0.8 + rnd() * 0.8)); s.renderOrder = 5; scene.add(s); clouds.push(s); }

  const head = (i: number) => { const a = stops[i], b = stops[i + 1]; return Math.atan2((b.lon - a.lon) * Math.cos(a.lat * RAD), b.lat - a.lat); };
  const turn = (a: number, b: number) => ((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI, M = new T.Matrix4(), q = new T.Vector3();

  function draw(s: Moment, now: number) {
    const small = W < SMALL, d = ease((s.p - 0.1) / (DESCENT_END - 0.14)), { leg, v, lon: lo, lat: la } = along(s.u);
    // the plane faces its leg and banks into the next one just before arriving
    const h0 = head(leg), dh = leg < N - 2 ? turn(h0, head(leg + 1)) : 0, w0 = ease((v - 0.8) / 0.2) * 0.5, pre = leg > 0 ? turn(head(leg - 1), h0) : 0, w1 = (1 - ease(v / 0.2)) * 0.5;
    const go = clamp((s.p - 0.925) / 0.075) ** 2; let hd = h0 + dh * w0 - pre * w1; hd += turn(hd, 1.25) * ease((s.p - 0.905) / 0.04); // after the last city it flies off, out into the world
    const roll = clamp(dh * w0 + pre * w1, -0.6, 0.6);
    const a = stops[leg], b = stops[leg + 1], L = Math.min(Math.hypot(a.lon - b.lon, a.lat - b.lat), 8), alt = R + LIFT[0] + 0.25 + Math.sin(Math.PI * v) * LIFT[1] * L / 5;
    const fit = fitDist(40, small ? 30 : 37, small ? 120 : 46, W / H), dist = 150 * (fit / 150) ** d;
    look(cam, mix(24 + Math.sin(now * 0.2), 35.3, d), mix(30, 38.7, d), dist, mix(52, 44, d), mix(0, mix(-9, 5, clamp((s.p - 0.4) / 0.6)), d));
    const sx = mix(small ? 0 : 0.2, 0, ease((s.p - 0.08) / 0.16)), sy = mix(small ? -0.14 : 0.02, small ? -0.16 : -0.06, d);
    cam.aspect = W / H; cam.setViewOffset(W, H, -sx * W, -sy * H, W, H);
    cam.fov = 40; cam.updateProjectionMatrix(); uni.hz.value = d * 0.55; uni.hd.value = Math.max(70, fit * 1.7); uni.fo.value = ease((s.p - DESCENT_END + 0.12) / 0.12) * 0.62;
    const P = V(lo, la, alt), U = P.clone().normalize(), E = new T.Vector3(-Math.sin(lo * RAD), 0, -Math.cos(lo * RAD)), Nn = U.clone().cross(E), F = Nn.multiplyScalar(Math.cos(hd)).addScaledVector(E, Math.sin(hd));
    M.makeBasis(F.clone().cross(U), U, F.clone().negate()); holder.quaternion.setFromRotationMatrix(M); holder.position.copy(P).addScaledVector(U, Math.sin(now * 1.3) * 0.02 + go * 2).addScaledVector(F, go * 22);
    pl.rotation.z = -roll; const big = ease((s.p - 0.34) / 0.12); holder.visible = big > 0; holder.scale.setScalar((small ? 2.4 : 1.25) * big + 0.001);
    clouds.forEach((c) => { c.material.opacity = clamp((c.position.distanceTo(cam.position) - 5) / 8) * 0.75 * d; c.visible = d > 0.05; });
    route.upto(s.on ? s.u : 0); route.group.visible = s.on;
    gl.render(scene, cam);
  }

  return {
    draw,
    resize(w: number, h: number) { W = w; H = h; gl.setPixelRatio(Math.min(devicePixelRatio, W < SMALL ? 2 : 1.75)); gl.setSize(W, H, false); },
    /** Screen position of a city, in px. */
    at(i: number): [number, number] { q.copy(V(stops[i].lon, stops[i].lat, R + 0.35)).project(cam); return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H]; },
  };
}
