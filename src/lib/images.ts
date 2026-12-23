import { getCollection, type CollectionEntry } from 'astro:content';
import { mediaUrl } from './media';
import { fmtDate, genreColor } from './works';

export type ImageWork = CollectionEntry<'images'>;

// 낱장 화보(from 없음)만 목록에 쓴다. from 이 있는 항목은 영상 리소스.
export async function getImages(includeResources = false): Promise<ImageWork[]> {
  const all = await getCollection('images');
  return all
    .filter((i) => includeResources || !i.data.from)
    .sort((a, b) => b.data.생성일.valueOf() - a.data.생성일.valueOf() || a.id.localeCompare(b.id));
}

// 고를 거리가 되는 태그만(많이 쓴 순 → 이름순). 모든 이미지에 똑같이 달린 태그는 골라도 결과가 같아서 뺀다
export const imageTags = (images: ImageWork[]): string[] => {
  const solo = images.filter((i) => !i.data.from), n = new Map<string, number>();
  solo.forEach((i) => i.data.tags.forEach((t) => n.set(t, (n.get(t) ?? 0) + 1)));
  return [...n].filter(([, c]) => c < solo.length).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko')).map(([t]) => t);
};

// Pinterest식 열: 순서대로 가장 짧은 열에 넣는다(높이 = 1/비율, 타일 높이 상한 10/21 반영). 열 높이가 고르게 맞는다
export const tileRatio = (i: ImageWork) => Math.max(i.data.width / i.data.height, 10 / 21);
// 목록·오프닝용 작은 사본(-sm.webp). webp 가 아니면 원본
export const imageThumb = (i: ImageWork) => mediaUrl(`images/${i.data.image.replace(/\.webp$/, '-sm.webp')}`);
export const toColumns = (items: ImageWork[], cols = 4): ImageWork[][] => {
  const out: ImageWork[][] = Array.from({ length: cols }, () => []);
  const h = new Array(cols).fill(0);
  items.forEach((it) => { const k = h.indexOf(Math.min(...h)); out[k].push(it); h[k] += 1 / tileRatio(it); });
  return out;
};

// 전체 탭 Stills: 6열×3행 18칸이 빈칸 없이 차게 고른다. 큰 칸(2×2) 2개는 세로 이미지, 가로 이미지는 두 칸, 나머지는 한 칸.
// 순서는 featured 먼저, 그다음 최신순
export const pickStills = (images: ImageWork[]) => {
  const list = [...images.filter((i) => i.data.featured), ...images.filter((i) => !i.data.featured)];
  const land = (i: ImageWork) => i.data.width / i.data.height > 1.15;
  const big = list.filter((i) => !land(i)).slice(0, 2);
  const rest: ImageWork[] = [];
  let left = 10;
  for (const i of list) {
    if (big.includes(i)) continue;
    const n = land(i) ? 2 : 1;
    if (n > left) continue;
    rest.push(i); left -= n;
    if (!left) break;
  }
  return [...big.map((item) => ({ item, mosaic: 'big' as const })), ...rest.map((item) => ({ item, mosaic: land(item) ? 'land' as const : 'tall' as const }))];
};

// 이미지 모달 한 장의 데이터(제목·프롬프트·상세). 목록 HTML에는 넣지 않고 /images.json 으로 따로 받는다.
export const imageItem = (item: ImageWork, shown: string[], sourceTitle?: string) => {
  const d = item.data;
  return {
    kind: 'image' as const, title: d.title, label: '', tags: d.tags.filter((t) => shown.includes(t)).map((t) => ({ name: t, color: genreColor(t) })), src: mediaUrl(`images/${d.image}`), prompt: (item.body ?? '').trim(),
    details: [['모델', d.model], ['품질', d.품질 ?? ''], ['해상도', (d.해상도 ?? `${d.width}x${d.height}`).replace('x', ' × ')], ['비율', d.비율 ?? ''], ['생성일', fmtDate(d.생성일)]] as [string, string][],
    ...(d.from ? { source: { href: `/p/${d.from}/`, label: sourceTitle ?? d.from } } : {}),
  };
};
