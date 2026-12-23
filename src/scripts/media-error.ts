// 영상·큰 이미지를 받지 못했을 때 그 자리를 안내와 '다시 시도'로 덮는다(design-system 6.19). box = 미디어를 담은 상자
export function mediaError(box: HTMLElement) {
  let el: HTMLElement | null = null;
  const hide = () => { el?.remove(); el = null; };
  const show = (message: string, retry: () => void) => {
    hide();
    el = document.createElement('div'); el.className = 'm-err'; el.setAttribute('role', 'alert');
    const p = document.createElement('p'); p.textContent = message;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pill'; b.textContent = '다시 시도';
    b.addEventListener('click', () => { hide(); retry(); });
    el.append(p, b); box.append(el);
  };
  return { show, hide };
}

// 영상에 오류 안내를 붙인다. 다시 시도하면 보던 위치부터 이어서 재생한다
export function watchVideo(video: HTMLVideoElement, box: HTMLElement) {
  const ui = mediaError(box);
  const fail = () => {
    if (!video.getAttribute('src')) return;
    const at = video.currentTime;
    ui.show('영상을 불러오지 못했습니다', () => {
      if (at) video.addEventListener('loadedmetadata', () => { video.currentTime = at; }, { once: true });
      video.load(); video.focus(); video.play().catch(() => {});
    });
  };
  video.addEventListener('error', fail);
  video.addEventListener('loadstart', ui.hide);
  if (video.error) fail(); // 스크립트보다 먼저 실패한 경우
  return ui;
}
