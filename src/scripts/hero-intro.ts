// 전체 탭 오프닝(약 2초): 문구 사이의 작은 프레임에서 작품들이 넘어가다가, 그 프레임이 커지며 대표 영상 자리로 간다.
// .intro 는 vt.js 가 첫 렌더 전에 붙인다(밖에서 들어오거나 새로고침할 때만, 모션 줄이기면 붙이지 않음).
// 도착 화면은 원래 레이아웃 그대로이고, 시작 상태만 transform 으로 만든다. 스크롤·누름·키 입력이면 바로 도착 화면으로 간다.
const EASE = 'cubic-bezier(.7,0,.15,1)';
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function initHeroIntro() {
  const root = document.documentElement;
  if (!root.classList.contains('intro')) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  const h1 = hero?.querySelector<HTMLElement>('h1');
  const vwin = hero?.querySelector<HTMLElement>('.vwin');
  const words = [...(hero?.querySelectorAll<HTMLElement>('.hero__w') ?? [])];
  if (!hero || !h1 || !vwin || words.length < 3 || scrollY > 0) { root.classList.remove('intro'); dispatchEvent(new Event('introend')); return; }

  const nums = [...hero.querySelectorAll<HTMLElement>('.hero__say dd')].map((el) => ({ el, to: Number(el.textContent) }));
  const anims: Animation[] = [];
  const reel: HTMLImageElement[] = [];
  let over = false;
  const play = (el: HTMLElement, frames: Keyframe[], o: KeyframeAnimationOptions) => { const a = el.animate(frames, { fill: 'both', ...o }); anims.push(a); return a; };

  const EVENTS = ['wheel', 'touchmove', 'pointerdown', 'keydown', 'scroll', 'resize'];
  const finish = () => {
    if (over) return;
    over = true;
    EVENTS.forEach((e) => removeEventListener(e, finish));
    anims.forEach((a) => a.cancel());
    reel.forEach((i) => i.remove());
    nums.forEach(({ el, to }) => { el.textContent = String(to); });
    vwin.style.transformOrigin = '';
    root.classList.remove('intro', 'intro-run', 'intro-land');
    dispatchEvent(new Event('introend')); // 대표 영상은 오프닝이 끝난 뒤 재생한다(hero-video.ts)
  };
  EVENTS.forEach((e) => addEventListener(e, finish, { passive: true }));

  const count = () => {
    const t0 = performance.now() + 480; // 숫자가 보이기 시작할 때 센다
    const step = (now: number) => {
      if (over) return;
      const t = Math.min(1, Math.max(0, (now - t0) / 1100));
      nums.forEach(({ el, to }) => { el.textContent = String(Math.round(to * (1 - Math.pow(1 - t, 3)))); });
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // 시작 상태 계산: 첫 단어 뒤를 프레임 폭만큼 벌리고, 문구 전체를 화면 가운데에 맞춘다
  const layout = () => {
    const H = h1.getBoundingClientRect(), V = vwin.getBoundingClientRect(), R = words.map((w) => w.getBoundingClientRect());
    const fs = parseFloat(getComputedStyle(h1).fontSize);
    const fh = fs * 0.76, fw = fh * (V.width / V.height), gap = fw + fs * 0.12;
    const shift = R.map((r, i) => (i > 0 && Math.abs(r.top - R[0].top) < 4 ? gap / 2 : -gap / 2)); // 다음 줄로 넘어간 단어는 첫 단어를 따라간다
    const left = Math.min(...R.map((r, i) => r.left + shift[i])), right = Math.max(...R.map((r, i) => r.right + shift[i]));
    const s = Math.min(1, (hero.querySelector('.hero-in')!.getBoundingClientRect().width) / (right - left));
    const top = R[0].top, bottom = R[2].bottom, head = 64;
    const tx = root.clientWidth / 2 - H.left - s * ((left + right) / 2 - H.left);
    const ty = (head + innerHeight) / 2 - H.top - s * ((top + bottom) / 2 - H.top);
    const fx = H.left + tx + s * ((R[0].right + R[1].left) / 2 - H.left), fy = H.top + ty + s * (R[0].top + R[0].height * 0.5 - H.top);
    const k = (fh * s) / V.height;
    return {
      shift, h1: `translate(${tx}px,${ty}px) scale(${s})`, k,
      frame: (m = 1) => `translate(${fx - (V.width * k * m) / 2 - V.left}px,${fy - (V.height * k * m) / 2 - V.top}px) scale(${k * m})`,
    };
  };

  const run = async () => {
    await Promise.race([document.fonts.ready, wait(600)]); // 글꼴이 바뀌면 단어 폭이 달라진다
    if (over) return;
    const L = layout();
    const radius = `${8 / L.k}px`;
    vwin.style.transformOrigin = '0 0';
    h1.style.transformOrigin = '0 0';
    nums.forEach(({ el }) => { el.textContent = '0'; });
    const h = play(h1, [{ transform: L.h1 }, { transform: 'none' }], { duration: 680, delay: 180, easing: EASE }); // 프레임이 먼저 빠져나간 뒤 글자가 닫힌다
    const ws = words.map((w, i) => play(w, [{ transform: `translateX(${L.shift[i]}px)` }, { transform: 'none' }], { duration: 680, delay: 180, easing: EASE }));
    const land = [h, ...ws];
    land.forEach((a) => a.pause());
    root.classList.add('intro-run');
    play(vwin, [{ transform: L.frame(0.3), opacity: 0, borderRadius: radius }, { transform: L.frame(), opacity: 1, borderRadius: radius }], { duration: 380, delay: 220, easing: 'cubic-bezier(.2,.7,.2,1)' });

    // 넘겨 볼 작품 장면. 1.1초 안에 온 것만 쓰고 기다리지 않는다
    const urls: string[] = JSON.parse(hero.dataset.reel ?? '[]').slice(0, innerWidth <= 600 ? 6 : 10);
    const ready: (HTMLImageElement | undefined)[] = [];
    const all = Promise.all(urls.map(async (u, i) => {
      const img = new Image();
      img.src = u; img.alt = ''; img.className = 'hero__reel';
      try { await img.decode(); ready[i] = img; } catch { /* 못 받은 장면은 건너뛴다 */ }
    }));
    await Promise.all([wait(620), Promise.race([all, wait(1100)])]);
    const shots = ready.filter((i): i is HTMLImageElement => !!i);
    for (let i = 0; i < shots.length && !over; i++) {
      reel.push(shots[i]);
      vwin.append(shots[i]);
      if (i) shots[i - 1].style.visibility = 'hidden';
      await wait(95 + 70 * Math.pow(i / shots.length, 3)); // 끝으로 갈수록 조금씩 느려진다
    }
    if (over) return;
    reel.forEach((i) => i.remove()); // 마지막에 걸리는 장면은 대표작
    await wait(260);
    if (over) return;

    root.classList.add('intro-land');
    count();
    land.forEach((a) => a.play());
    play(vwin, [{ transform: L.frame(), borderRadius: radius }, { transform: 'none', borderRadius: getComputedStyle(hero).getPropertyValue('--r-xl') }], { duration: 800, easing: EASE });
    await wait(1650);
    h1.style.transformOrigin = '';
    finish();
  };
  run().catch(finish);
}
