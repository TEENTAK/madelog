// 전체 탭 히어로 스크롤 모션: 소개 문구가 위로 물러나고, 넓은 대표 영상이 제자리로 줄어들면 옆에 작품 정보가 나타난다.
// 크기·위치는 모두 pages.css 의 '스크롤 모션' 구간에서 계산하고, 여기서는 진행도(0~1)만 CSS 변수로 넘긴다.
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

export function initHeroScroll() {
  const hero = document.querySelector<HTMLElement>('.hero');
  const stage = hero?.querySelector<HTMLElement>('.hero__stage');
  const info = hero?.querySelector<HTMLElement>('.hero__info');
  if (!hero || !stage || !info) return;
  const mq = matchMedia('screen and (min-width:1001px) and (min-height:600px) and (prefers-reduced-motion:no-preference)'); // pages.css 와 같은 조건
  let on = false, p = 0, raf = 0;

  // 전환 + 머무름 구간의 길이(pages.css 의 80svh). 그 뒤 남는 구간은 Films 가 올라오는 자리라 음수 margin 만큼 뺀다
  const span = () => Math.max(1, hero.offsetHeight - stage.offsetHeight + parseFloat(getComputedStyle(hero).marginBottom));
  const MOVE = 45 / 80; // 그중 전환에 쓰는 비율. 나머지는 완성된 작품 장면을 보여 주는 시간
  const target = () => clamp((stage.getBoundingClientRect().top - hero.getBoundingClientRect().top) / span() / MOVE);
  const render = () => {
    const set = (k: string, v: number) => hero.style.setProperty(k, v.toFixed(4));
    set('--p-w1', seg(p, 0, 0.4)); set('--p-w2', seg(p, 0.06, 0.46)); set('--p-w3', seg(p, 0.12, 0.52)); // 단어가 차례로 물러난다
    set('--p-say', seg(p, 0, 0.3)); set('--p-v', seg(p, 0, 0.7)); set('--p-info', seg(p, 0.6, 0.95));
    info.style.pointerEvents = p < 0.75 ? 'none' : '';
  };
  const tick = () => {
    raf = 0;
    if (!on) return;
    const t = target();
    p += (t - p) * 0.18;
    if (Math.abs(t - p) < 0.0005) p = t;
    render();
    if (p !== t) raf = requestAnimationFrame(tick);
  };
  const jump = () => { p = target(); render(); }; // 새로고침·뒤로 가기·창 크기 변경은 바로 맞춘다
  const evaluate = () => { on = mq.matches; if (on) jump(); else info.style.pointerEvents = ''; };
  addEventListener('scroll', () => { if (on && !raf) raf = requestAnimationFrame(tick); }, { passive: true });
  addEventListener('resize', () => { if (on) jump(); }, { passive: true });
  mq.addEventListener('change', evaluate);
  // 키보드로 아직 보이지 않는 '작품 보기'에 오면 작품 정보가 보이는 위치까지 내린다
  info.addEventListener('focusin', () => {
    if (on && target() < 1) scrollTo({ top: span() * 0.8, behavior: 'instant' });
  });
  evaluate();
}
