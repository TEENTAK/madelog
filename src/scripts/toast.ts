// 짧은 결과 알림(복사 등). 화면에 하나만 띄우고 1.8초 뒤 사라진다. 모양은 design-system 6.18
// 모달(aria-modal)이 열려 있으면 바깥 요소를 화면 낭독기가 읽지 않을 수 있어, 모달 안의 알림 자리(live)에도 같은 문구를 넣는다
let timer = 0;
export function toast(message: string, live?: HTMLElement | null) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message; el.classList.add('on');
  if (live) live.textContent = message;
  clearTimeout(timer);
  timer = window.setTimeout(() => { el.classList.remove('on'); if (live) live.textContent = ''; }, 1800);
}

export async function copyText(text: string, done: string, live?: HTMLElement | null) {
  try { await navigator.clipboard.writeText(text); toast(done, live); }
  catch { toast('복사하지 못했습니다', live); }
}
