// 전체 탭 대표 영상: 화면에 보이면 무음 자동재생, 영상 영역을 누르면 재생/일시정지, 소리 켜기 버튼.
// 모션 줄이기 설정·데이터 절약 모드·휴대폰 폭(600px 이하)·느린 회선(2g/3g)에서는 자동재생하지 않고 포스터 + 재생 버튼(누르면 재생)으로 둔다.
//   대표 영상은 완성본 전체(수십 MB가 될 수 있음)라서, 휴대폰 데이터로 자동으로 받지 않게 한다(PageSpeed 2026-11-29: 모바일에서 15MB).
// 자동재생도 페이지 로드(load)가 끝난 뒤에 받기 시작한다 — 포스터(LCP)·글꼴·첫 화면 이미지와 대역폭을 다투지 않게.
export function initHeroVideo() {
  const box = document.querySelector<HTMLElement>('[data-hero-video]');
  const video = box?.querySelector<HTMLVideoElement>('video.hero-video');
  if (!box || !video) return;
  const toggle = box.querySelector<HTMLButtonElement>('[data-hv="toggle"]')!;
  const sound = box.querySelector<HTMLButtonElement>('[data-hv="sound"]');
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const saveData = conn?.saveData === true;
  const slow = /(^|-)2g$|^3g$/.test(conn?.effectiveType ?? '');
  const phone = matchMedia('(max-width: 600px)').matches;
  let held = rm.matches || saveData || slow || phone; // true = 사용자가 멈췄거나 자동재생을 하지 않는 상태
  let visible = false;
  // 자동재생은 페이지 로드가 끝난 뒤에만(사용자가 직접 누른 재생은 바로)
  let ready = document.readyState === 'complete';
  if (!ready) addEventListener('load', () => { ready = true; setTimeout(sync, 300); }, { once: true });

  const load = () => {
    if (video.src) return;
    video.src = video.dataset.src!;
    video.addEventListener('playing', () => video.classList.add('on'), { once: true });
  };
  const ui = () => {
    const playing = !video.paused;
    box.classList.toggle('is-playing', playing);
    toggle.setAttribute('aria-label', playing ? '대표 영상 일시정지' : '대표 영상 재생');
    if (sound) {
      const label = video.muted ? '소리 켜기' : '소리 끄기';
      sound.setAttribute('aria-pressed', String(!video.muted));
      sound.setAttribute('aria-label', label); sound.title = label;
      sound.classList.toggle('on', !video.muted);
    }
  };
  const sync = () => {
    if (visible && !held && !document.hidden && ready && !document.documentElement.classList.contains('intro')) {
      load();
      // 자동재생이 막히면(저전력 모드 등) 재생 버튼을 보여 준다
      video.play().catch(() => { held = true; ui(); });
    } else video.pause();
  };

  video.addEventListener('play', ui);
  video.addEventListener('pause', ui);
  video.addEventListener('volumechange', ui);
  toggle.addEventListener('click', () => { held = !video.paused; if (!held) { visible = true; ready = true; } sync(); });
  sound?.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted && video.paused) { held = false; visible = true; ready = true; sync(); } // 소리를 켜면 멈춰 있어도 재생
    ui();
  });
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; sync(); }, { threshold: 0.25 }).observe(box);
  document.addEventListener('visibilitychange', sync);
  addEventListener('introend', sync); // 전체 탭 오프닝 중에는 재생하지 않는다
  rm.addEventListener('change', () => { if (rm.matches) { held = true; sync(); } });
  ui();
}
