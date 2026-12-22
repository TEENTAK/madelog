// 히어로 스크롤 모션 배치를 첫 페인트 전에 켠다(레이아웃 밀림 방지). 조건은 hero-motion.ts 의 canRun 과 같아야 한다
(function () {
  if (matchMedia('(min-width:1240px)').matches && window.innerHeight >= 640 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.currentScript.parentElement.classList.add('is-motion-enabled');
  }
})();
