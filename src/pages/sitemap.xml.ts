import type { APIRoute } from 'astro';
import { getWorks } from '../lib/works';

// 검색 엔진용 사이트 지도. 목록 3개 + 작품 상세. 이미지 하나하나는 /images#<id> 뷰어라 따로 넣지 않는다.
// 주소는 끝 슬래시 형태(Cloudflare 가 /videos → /videos/ 로 넘기므로 최종 주소를 넣는다). 작품의 lastmod 는 작품 날짜, 목록은 가장 최근 작품 날짜.
export const GET: APIRoute = async ({ site }) => {
  const works = await getWorks();
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const latest = works.length ? day(new Date(Math.max(...works.map((w) => w.data.date.getTime())))) : undefined;
  const url = (path: string, lastmod?: string) =>
    `  <url><loc>${new URL(path, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    url('/', latest),
    url('/videos/', latest),
    url('/images/'),
    ...works.map((w) => url(`/p/${w.id}/`, day(w.data.date))),
    '</urlset>',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
