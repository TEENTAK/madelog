// 긴 설명 접기: 5줄까지 보이고, 2줄 이상 넘칠 때만 '더 보기'를 단다(한 줄 때문에 접지 않는다)
export function initFold() {
  document.querySelectorAll<HTMLElement>('[data-fold]').forEach((box) => {
    const p = box.querySelector('p')!, b = box.querySelector('button')!;
    let open = false;
    const fit = () => {
      box.classList.remove('is-cut');
      const long = p.scrollHeight / parseFloat(getComputedStyle(p).lineHeight) > 6.5;
      b.hidden = !long; box.classList.toggle('is-cut', long && !open);
    };
    b.addEventListener('click', () => { open = !open; b.setAttribute('aria-expanded', String(open)); b.querySelector('span')!.textContent = open ? '접기' : '더 보기'; fit(); });
    fit(); document.fonts.ready.then(fit); addEventListener('resize', fit);
  });
}
