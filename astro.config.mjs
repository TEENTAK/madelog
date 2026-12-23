import { defineConfig } from 'astro/config';

// 정적 사이트. site 는 OG·canonical·sitemap 절대 주소용이며, 도메인을 사면 바꾼다(public/robots.txt 의 Sitemap 주소도 같이).
export default defineConfig({
  site: 'https://madelog.teentak.workers.dev',
  output: 'static',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false }, // 로컬 화면을 실제 사이트와 똑같이 본다
  // 작은 스크립트를 HTML에 인라인하지 않는다(CSP script-src 'self' 유지)
  vite: { build: { assetsInlineLimit: 0 } },
});
