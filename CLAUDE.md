# MADE.LOG

개인 AI 이미지·영상 작업물 아카이브 사이트. **프롬프트를 공유하는 사이트가 아니라 본인 작업물을 보관·전시하는 용도**라서 프롬프트는 있을 때만 보여 주는 선택 정보다. Astro 7 정적 사이트, 한국어 UI.

> 현재 상태·남은 일은 `docs/HANDOFF.md`에 있다. 작업을 시작할 때 함께 읽고, 끝나면 상태를 갱신해 같이 커밋한다(Claude Code와 claude.ai 채팅이 같은 문서를 본다).

## 환경과 명령
- Mac, **Node 22.23.4 이상 필요**(Astro 7.4.13). 낮으면 먼저 Node를 올린다. 영상·이미지 처리에는 ffmpeg/ffprobe(libwebp, libx264)가 필요하다. 2026-11-27 기준 설치된 ffmpeg에 libwebp가 없다(`thumbs.mjs`·`new-work`는 libwebp가 없으면 PNG→sharp로 우회).
- Python Playwright(webapp-testing 스킬용)는 `~/.venvs/playwright`에 있다(`~/.venvs/playwright/bin/python`). Homebrew Python은 전역 pip 설치를 막는다(PEP 668).
- `npm run dev` → http://localhost:4321 · `npm run build` · `npm run preview`
- `npm run new-work -- <작품 폴더> [--slug 이름] [--yes] [--force]` — 새 영상 작품 추가(아래 참고)
- `npm run thumbs` — 빠진 썸네일만 만든다: 이미지 `<id>-sm.webp`(가로 640, 목록 타일 srcset용), 클립 `clips/**/<이름>.webp`(첫 프레임, 상세 Video Clip 목록용). new-work도 새 클립은 자동으로 만든다. **썸네일이 R2에 없으면 사이트에서 이미지가 깨지니 push 전에 upload-media를 먼저 한다.**
- 배포: Cloudflare Workers(정적 자산, `wrangler.jsonc`) → https://madelog.oaomov.workers.dev. GitHub `TEENTAK/madelog`의 `main`에 push하면 Workers Builds가 `npm run build` → `npx wrangler deploy`를 자동 실행한다. 미디어는 R2 버킷 `madelog-media`(공개 개발 URL, 주소는 `.env.production`의 `PUBLIC_MEDIA_BASE_URL`)에서 불러온다. 도메인은 아직 없다(구입하면 R2 사용자 지정 도메인·Workers 도메인과 `astro.config.mjs`의 `site`, `.env.production`을 바꾼다).
- 미디어를 추가·변경하면 `npm run upload-media -- madelog-media`로 R2에 올린다(코드 push와 별개). 바뀐 파일만 올리며 기록은 `.r2-manifest-<버킷>.tsv`(Git 제외). `--dry`는 목록만, `--init`은 기록만(이미 다 올라가 있을 때 처음 한 번), `--prune`은 로컬에서 지운 파일을 R2에서도 지운다. 로컬에서 바로 배포할 때는 `npm run deploy`(빌드 후 `dist/media` 제거). 처음엔 `npx wrangler login`이 필요하다.
- 콘텐츠(`content/`)만 고쳐도 push해야 사이트에 반영된다.
- **R2 저장 용량은 9GB를 넘기지 않는다**(무료 한도 10GB-month, 초과 시 자동 과금). `scripts/upload-media.mjs`가 `media-local` 크기를 확인해 9GB 초과 시 중단하고 7.2GB 초과 시 경고한다. 영상·이미지를 크게 추가하기 전에 현재 용량을 먼저 알리고, 원본이 아닌 웹용 변환본만 올린다. `media-local`에서 지운 파일은 업로드 때 목록으로 알려 주고, `--prune`을 붙여야 R2에서도 지운다.

## 폴더 구조
```
content/works/<슬러그>/index.md   영상 작품(frontmatter + 제작기 본문), prompts/ 에 프롬프트 원문
content/images/<YYYYMMDD-NN>.md   이미지(화보) 1장 = 파일 1개 (본문 = 프롬프트 전문, 없으면 비움)
content/tags.yaml                 태그 사전: 장르 → 색 이름(없는 태그는 회색 tag--model)
media-local/                      Git 제외. R2 경로와 같은 구조. public/media 가 이 폴더를 가리킨다
src/content.config.ts             스키마(Zod). width/height 필수, 극단 비율은 빌드 경고만
src/lib/media.ts                  미디어 주소는 여기서만 만든다(PUBLIC_MEDIA_BASE_URL, 기본 /media)
src/styles/design-system.css      디자인 시스템 v2.0(캔버스도 v2.0, 2026-12-23). 고치면 pages.css와 함께 캔버스도 맞춘다
src/styles/pages.css              페이지 전용 배치 규칙
src/pages/                        / (전체) · /videos/ · /images/ · /p/<슬러그>/ · sitemap.xml (사이트 안 링크·canonical 은 끝 슬래시 형태: Cloudflare 가 /videos → /videos/ 로 넘김)
src/scripts/                      viewer.ts(공유 뷰어 모달) · image-list.ts(이미지 12개씩·필터) · toast.ts(알림·복사) · media-error.ts(미디어 오류·다시 시도) · fold.ts(긴 설명 접기) · hero-scroll.ts(전체 탭 스크롤 모션) · hero-intro.ts(전체 탭 오프닝)
```

## 원본과 새 작품 추가
- 원본은 `~/Documents/AI Creative-Storage/VIDEO`, `.../IMAGES`에 있다. 작품은 폴더 안에서 `clips/`(part1/ 등 하위 가능)·`refs/`·`prompts/`·`_archive/`·`_rename-map.tsv`로 정리한다. 삭제하지 않고 이동만 한다. `VIDEO/_TEST`는 보류분이라 무시한다.
- 폴더 이름은 영문 슬러그다(사이트 주소가 된다). 정리된 폴더를 `new-work`에 주면 `media-local/works/<슬러그>/`(clips, refs/*.webp, poster·thumb·preview, final.mp4)와 `content/works/<슬러그>/index.md` 초안이 만들어진다. `index.md`가 이미 있으면 덮어쓰지 않는다(`--force`로만).
- **키프레임 프롬프트**: `prompts/keyframe-cNN.txt`(refs와 같은 이름)가 있으면 `new-work`가 그 레퍼런스의 `prompt`에 원문 그대로 넣고, 없는 장은 목록으로 알린다. 부분 수정한 스틸은 원래 생성 프롬프트를 그대로 쓰고, 짝이 확인되지 않은 것은 비워 둔다(사용자, 2026-12-26).
- 초안의 모델·태그·한 줄 소개는 비어 있으니 직접 채운다. **캐릭터 시트·스토리보드는 사이트에 올리지 않는다**(사용자, 2026-12-12) — 원본 폴더 `refs/`에 두지 말고 `_archive/`로. 이 결정 전에 올라간 것은 그대로 둔다(2026-12-23). `.rtf` 프롬프트는 복사만 되고 텍스트 변환은 아직 안 했다.
- 현재 작품 4개: aeri-jealousy, owner-gets-fired, summer-festival-romance, our-season (모델·태그·한 줄 소개 입력 완료).
- 이미지 64장(Aeri 화보, `content/images/20261001-01..64.md`, 모델 GPT Image 2.0)은 예전에 Notion에서 가져온 것이고, **Notion 가져오기는 더 쓰지 않는다**(사용자, 2026-12-23; `sync-notion` 스크립트·명령 삭제). 이후 이미지는 갤러리에서 올린다(아래 '갤러리 이미지 올리기·내리기'). 변환본(webp ≤2048px)은 `media-local/images/<id>.webp`, 원본은 `originals/images/`(둘 다 Git 제외)이고, frontmatter의 `notion:` 값은 예전 기록으로 남아 있다. 영상 리소스 이미지는 `from` 필드로 구분하고 기본 목록에서 제외한다.

## 갤러리 이미지 올리기·내리기 (2026-12-23 결정)
Fantasy Episode Gallery·Muse Gallery(`../Galleries/`)에서 골라 담은 실사 이미지를 `/images/`에 올리고 내리는 규칙이다. **스크립트 없이 사용자가 채팅에서 "담아 둔 것 올려줘 / 내려줘"라고 하면 Claude가 이 규칙대로 실행한다.** 새 카테고리·메뉴·섹션은 만들지 않고 Aeri 화보처럼 같은 `/images/`에서 태그로 구분한다(`from`은 비운다).

**장부와 원본**
- 올릴 후보는 각 갤러리 `Gallery/publish.json`(`{이미지ID: {basket, basket_at, published_at, madelog_id, unpublished_at, reason}}`)에서 `basket: true`이고 `published_at`만 있는 상태(올림)가 아닌 것이다. 이미지 정보(프롬프트·태그·생성일·크기·경로)는 갤러리 서버가 떠 있으면 `http://127.0.0.1:8765`(Fantasy)·`8766`(Muse)의 `/api/items`, 꺼져 있으면 `Gallery/library.csv`·`tags.json`·`IMAGES/`에서 읽는다. 원본(`IMAGES/`)은 읽기만 하고 고치거나 지우지 않는다.
- 상태: 담음=basket / 올림=published_at 있고 unpublished_at 없음 / 내림=unpublished_at 있고 basket 아님. 다시 담은 내림 이미지는 이력(unpublished_at·reason)을 그대로 둔다.

**올리기 순서**
1. **대상 확인과 점검.** 문제가 있으면 그 이미지는 올리지 않고 목록으로 알린다: 별 워터마크·AI 배지가 남은 것(갤러리 `wm`이 거짓이거나 `watermark_done`·`badge_done`에 없음), 캐릭터 시트·스토리보드·`close-up` 시트(사이트에 올리지 않기로 한 것), 파일을 찾을 수 없음, 제목이 숫자·파일명뿐(→ 프롬프트를 보고 제안 제목을 붙여 승인받는다). 프롬프트가 비어 있는 것은 올릴 수 있으나 알린다.
2. **승인 받기.** 올리기 전에 표로 보여 주고 사용자 승인을 받는다: 장수, 이미지별 `id`·제목·태그·모델, 변환 후 용량 합계, 올린 뒤 R2 총량(9GB 한도). 공개·되돌릴 수 없는 작업이라 이 승인 없이 R2 업로드·push는 하지 않는다.
3. **파일 만들기.**
   - `id`: 생성일(KST) `YYYYMMDD` + `-NN`. NN은 그날 `content/images/`에 이미 있는 최대 번호 + 1(두 자리, 100 넘으면 세 자리). `content/images/<id>.md`와 `media-local/images/<id>.webp`.
   - 변환: sharp로 회전 반영, 가로·세로 2048 이내(확대 안 함), webp quality 86(`sync-notion.mjs`와 같은 설정). 썸네일 `<id>-sm.webp`는 `npm run thumbs`.
   - frontmatter: `title`(갤러리 제목, 위 1번 예외), `image`, `width`·`height`(변환본 기준), `tags`, `model`(이미지 파일 메타데이터에는 모델명이 없다 — C2PA에 `Google Generative AI`만 기록됨, 2026-12-23 확인. 갤러리 생성모델 `Google`은 `Nano Banana`로 적고, 버전을 아는 경우(에피소드 기록 등)에만 `Nano Banana 2.1`처럼 쓴다. 그 밖의 값은 사용자에게 묻는다), `해상도`(`WxH`), `비율`(가까운 표준 비율 `1:1·3:4·4:3·2:3·3:2·9:16·16:9`), `생성일`(`YYYY-MM-DD`), `source: <fantasy|muse>/<IMAGES 기준 상대경로>`(장부와의 연결고리, 스키마가 모르는 키라 화면에는 안 나온다). 본문은 갤러리에 저장된 프롬프트 전문 그대로(`{@Shun}` 같은 갤러리 내부 캐릭터 표기도 영상 작품 본문과 같이 그대로 둔다. 없으면 비움).
   - **태그는 보는 사람 기준 두 가지만**, 이 순서로: ① 스타일 `실사`(갤러리 이미지는 모두 실사. Aeri 화보는 `미니어처`)와 **갤러리 기본 테마**(Fantasy Episode Gallery 이미지는 모두 `판타지`, Muse Gallery는 없음 — `일상` 같은 일반 테마가 갤러리끼리 섞이지 않게 하려는 것, 사용자 2026-12-23) ② 갤러리 테마 칩(`테마없음` 제외). 예: Fantasy `실사 · 판타지 · 일상`, Muse `실사 · 일상`. **캐릭터 이름·출처(갤러리 이름)·크리처·장소·시간대·구도 태그는 붙이지 않는다**(사용자, 2026-12-23: 보는 사람은 스타일·테마로 찾는다). 새 갤러리를 만들면 그 갤러리의 스타일·기본 테마를 `gallery_profile.py`와 이 규칙에 정한다.
4. **PR.** 브랜치 `add-gallery-images-<YYYYMMDD>`에 `content/images/*.md`만 커밋해 PR을 연다(미디어는 Git 제외). 규칙·결정 PR이 아니므로 병합은 사용자가 확인한다. **R2 업로드(`npm run upload-media -- madelog-media`)는 PR 병합 전에, 사용자 확인 후** 한다(썸네일이 R2에 없으면 이미지가 깨진다).
5. **장부 갱신.** PR 병합 뒤 **배포가 끝날 때까지 기다린다**(Workers Builds는 병합 후 보통 1~2분. `https://madelog.oaomov.workers.dev/images/`에 새 태그·`<id>`가 보이면 끝난 것. 병합 직후 `main`의 check-runs는 비어 있을 수 있어 사이트로 확인한다). 배포가 확인되면 갤러리 `publish.json`에 올린 이미지마다 `published_at`(오늘)·`madelog_id`(`<id>`)를 적고 `basket`·`basket_at`을 지운다. 이전에 내린 이력이 있으면 `history`에 옮겨 두고 `unpublished_at`·`reason`을 지운다(올림 상태가 되도록).

**내리기 순서** (사용자가 대상과 사유를 말하면 실행. 사유가 없으면 한 줄로 묻는다)
1. 대상 `id`를 장부의 `madelog_id`로 찾아 확인 표를 보여 주고 승인을 받는다. 되돌릴 수 없다(R2에서도 지운다).
2. 브랜치 `remove-gallery-images-<YYYYMMDD>`에서 `content/images/<id>.md`와 `media-local/images/<id>.webp`·`<id>-sm.webp`를 지우고 PR을 연다. 갤러리 원본과 프롬프트는 건드리지 않는다.
3. **PR 병합·배포가 확인된 뒤**(위와 같이 사이트에서 해당 이미지가 사라진 것을 확인) `npm run upload-media -- madelog-media --prune`으로 R2에서도 지운다(먼저 지우면 사이트에 깨진 이미지가 남는다). 먼저 `--dry`로 지울 목록이 의도한 것뿐인지 확인한다.
4. 장부에 `unpublished_at`(오늘)·`reason`을 적는다(`published_at`·`madelog_id`는 이력으로 남긴다).

## 확정된 결정
- 헤더 메뉴: 전체 / 영상 / 이미지. 푸터 이메일 oaomov.films@gmail.com(SNS 활동용, 2026-12-25). 모델 이름 띠(마퀴)는 뺐다(사용자, 2026-12-23). 작품 데이터 `model`에는 실제 버전을 적는다. About 페이지·이메일 수집·로그인·관리자 화면·다국어는 만들지 않는다.
- **화면 v2(2026-12-23)**: 아주 옅은 회색 바탕(`--bg` #f7f7f6, 완전한 흰색은 눈부셔서 쓰지 않음, 사용자) 미니멀·고딕만. 작품별 색·명조·서브 페이지의 큰 히어로·각진 모서리는 쓰지 않는다(사용자). 페이지 폭 1400, 화면 폭 기준은 600·1000·1240 세 개만.
  - 제목 크기 순서: 전체 탭 문구 display-1 > 페이지·작품 제목 h1 > 섹션·대표작 h2 > 이전·다음 h3 > 카드 제목 16px. 카드 제목은 썸네일 크기와 상관없이 같다.
  - 목록 썸네일은 모두 16:9로 채운다. 세로작은 위에서 30% 지점 기준으로 자른다(흐린 여백 없음). 카드는 사진 아래 제목·길이, 장르는 색 점+글자(`Genres.astro`, 색은 `tags.yaml` → `--dot-*`), 날짜는 글자로 적는다(파스텔 라벨은 버튼처럼 보여 화면에서 쓰지 않음. 사용자, 2026-12-23).
  - 상세: 가로작은 영상 옆, 세로작은 영상을 붙여 둔 오른쪽에 제목·설명·정보를 한 묶음으로 둔다. 설명이 6줄을 넘으면 5줄로 접고 '더 보기'.
  - 버튼은 역할마다 모양이 다르다(`design-system.css` 6.0b, 사용자, 2026-12-23): 라임 면 = CTA만 / 테두리 알약 `.pill` = 보조 행동 / 작은 알약 `.chip` = 고르기 / 글자+화살표 `.link` = 이동 / 아이콘+회색 글자 `.link--act` = 주변 기능(복사·정렬·펼치기) / 면 없는 글자 `.meta` = 누를 수 없는 정보. 링크 복사는 상세 맨 위 줄에서 '작품 목록'의 반대쪽 끝에 둔다. 상세의 클립 칩은 `완성본 | 클립 1 2 3`처럼 숫자만 적고 파트가 있으면 파트별로 묶는다(사용자, 2026-12-23).
  - 라임 주 버튼은 한 화면에 하나. 모델 필터는 모델이 2개 이상이고 스타일과 다르게 나뉠 때만 보인다(지금은 실사 = Nano Banana, 미니어처 = GPT Image 2.0이라 숨김). 이미지 태그 필터는 `전체 스타일 | 테마` 순서로 묶고(`tags.yaml`의 `styles`), 모든 이미지에 똑같이 달린 태그는 빼며 남는 것이 없으면 개수만 보인다. 모달은 스타일은 글자, 테마는 색 점+글자(새 테마의 색은 `tags.yaml`의 `genres`에 연결). 모달에는 '이미지·영상·생성 결과' 같은 당연한 말을 적지 않는다.
- 디자인: 화이트·그레이·블랙, 포인트 컬러는 #e4f222, 포인트 위 가는 선은 `--primary-line`(#bcc631, 1px: 로고 점만. **주 버튼은 보더 없이 라임 면만**). 모델 태그와 장르 태그는 같은 폰트. 폰트 Pretendard / Inter Tight / Geist Mono — 외부 CDN 없이 `public/fonts`에서 직접 내려줌(`src/styles/fonts.css`). 태그는 파스텔.
- 위계 토큰(v1.0, 2026-11-27): 글자 9단계 — 작은 글자 4개 고정(caption 12·ui 13·small 14·body 16), 제목·디스플레이 5개는 390→1240px에서 clamp로 자동 변화(h3 20→24·h2 24→32·h1 32→48·display-2 40→64 예비 · display-1 56→147(전체 탭 문구가 한 줄로 화면 폭을 채움) 전체 탭 히어로). 굵기 600/700/800. 회색은 ink·body·muted / sf·sf-2 / line·line-strong. 새 규칙에는 px 대신 이 토큰을 쓴다(히어로 모션 전용 크기는 명세값 유지).
- 버튼 = 알약(radius 999), 태그 = 각진 라벨(`--r-tag` 6px, 높이 22, 누를 수 없음). 버튼 높이: `.chip` sm 32(필터·클립 선택·검색·영상 창 버튼) · `.pill` md 40(보조·닫기 원형) · `.pill--primary`·더 보기 lg 48. 터치 기기(pointer:coarse)는 모두 44. 영상 창과 작품 정보의 CTA 이름은 "작품 보기"로 통일.
- 영상 리스트는 전체 탭과 같은 고정 열 격자(`.vgrid`, 2026-12-23 `.gal` 줄맞춤에서 변경), 한 번에 **9개씩** 더 보기(검색·정렬·장르 모두 주소에 반영). 전체 탭은 첫 작품이 큰 6칸 격자(`.vgrid--lead`), 이미지는 18칸 모자이크(`.stills`). 이미지는 Pinterest식 masonry, 12개씩(첫 로드 후 한 번 자동, 이후 "더 보기" 버튼, 스켈레톤), 모델별 필터 칩, 리소스 포함 토글(리소스가 있을 때만 표시). 개수는 `src/site.ts`의 `PAGE_SIZE` 한 곳에서 정한다. masonry 열은 "가장 짧은 열에 넣기"(서버 `toColumns`·클라이언트 `image-list.ts` 같은 규칙). 이미지 모달은 필터에 맞는 전체 목록을 넘기고, 열리지 않은 묶음으로 가면 그 묶음까지 연다.
- 전체 탭은 최신순 자동(영상 6·이미지 12) + `featured: true`는 앞에 고정. 필터는 주소(`?genre=`)에 반영, 검색은 제목·태그만. 캐릭터 이름처럼 화면에 안 보이지만 찾아져야 하는 말은 `tags.yaml`의 `search`에 적는다(예: 미니어처 → Aeri·애리).
- **작품 제목에 EP 번호를 넣지 않는다**(2026-12-23). 회차끼리 이어지는 이야기가 아니고 번호는 내부 관리용이다. 폴더·주소(슬러그)의 `ep<NN>`은 그대로 둔다.
- **NEW 태그는 쓰지 않는다**(삭제).
- **영상은 원본보다 크게 확대해 재생하지 않는다.** 영상 해상도는 대부분 720p급(720×1280 / 1280×720)이고 클립 길이는 대부분 6~10초다(30초 넘는 것도 일부 있음).
- 히어로 대표 영상: `featured: true`가 있으면 그것, 없으면 최신작. 완성본(없으면 첫 클립)을 원본 비율 그대로 보여 주고, 가로면 왼쪽·세로면 오른쪽에 놓는다. 기본 무음 + 소리 켜기 버튼, 모션이 꺼진 환경·휴대폰에서는 포스터 + 재생 버튼.
- 이미지 공유 미리보기(OG)는 필요 없고 `#해시` 주소만 쓴다. 영상 작품 상세(`/p/<슬러그>`)는 OG 이미지를 둔다.
- 상세 섹션 이름은 Making / References / Video Clip(Title Case), "비슷한 작품"은 없고 이전·다음 이동만 둔다.
- 이미지 모달과 영상 상세의 레퍼런스·클립은 공유 뷰어(`viewer.ts`)로 열고 `#해시`(`#clip-N`, `#ref-N`, 이미지는 `#<id>`)로 공유한다.
- **전체 탭 첫 화면은 사이트의 대문(인트로)이다**(사용자): 소개 문구가 주인공이고, 넓은 화면에서 대표 영상은 첫 화면 아래 30%에 윗부분만 보인다. 밖에서 들어오거나 새로고침할 때 오프닝(`vt.js`의 `.intro`, `hero-intro.ts`, 약 3초): 문구 사이 작은 프레임에서 작품 장면이 넘어가다가 그 프레임이 커져 대표 영상 자리로 가고 숫자가 0부터 센다. 스크롤·누름·키 입력이면 바로 건너뛴다. 빠르게 바뀌는 장면은 작은 프레임 안에서만 쓴다(광과민성). 사이트 안 이동·뒤로 가기에서는 틀지 않는다. 히어로는 두 묶음이다: 사이트 소개(문구·설명·개수)와 대표작(영상·제목·정보). 창 폭 1001px 이상·높이 600px 이상에서는 스크롤 모션(`src/scripts/hero-scroll.ts`)으로 두 장면을 잇는다 — 소개가 위로 물러나고, 아래에 걸친 넓은 영상이 올라오면서 줄어들며 옆에 작품 정보가 나타난다. 완성된 작품 장면은 화면 높이의 35%만큼 스크롤하는 동안 가운데 멈춰 있고, 그 뒤에 Films가 섹션 간격만 두고 바로 아래로 올라와 함께 넘어간다(머무는 구간을 없애지 않는다, 사용자). 켜는 조건은 `pages.css`와 스크립트에 같은 값으로 적는다. 모션 줄이기·태블릿 이하·낮은 창은 위아래로 나눈 일반 배치. `HERO-MOTION-SPEC.md`는 v1 기록.

## 남은 작업
1. (완료) 프롬프트 `.txt` 변환과 클립 연결. `our-season`는 원문이 없어 프롬프트·`refs`를 비워 둔다(원문이 생기면 `prompts/`에 넣고 클립에 `prompt`·`refs` 추가).
2. (완료) 히어로 스크롤 모션 — v2 방식으로 새로 만듦.
3. (완료) 이미지 태그 필터를 스타일 | 테마로 묶음(`tags.yaml`의 `styles`).
4. 도메인 구입 후 R2 사용자 지정 도메인(`r2.dev`은 요청 수 제한이 있어 임시용)과 사이트 주소로 교체. 휴대폰 화면 점검.
5. 캔버스의 푸터 이메일 자리표시값을 실제 값으로 맞추기(선택).

## 작업 규칙
- 사용자는 한국어로 대화하고, 기술 용어는 영어를 병기하는 것을 선호한다. 풀이 과정은 짧게, 불확실하면 추측하지 말고 질문한다.
- 원본 폴더의 파일을 지우지 않는다. `content/`의 `index.md`를 사용자가 직접 고쳤을 수 있으니 덮어쓰지 않는다.
- 디자인 시스템 CSS를 고치면 캔버스(https://claude.ai/artifact/CxnTjqXNmwsRDjzBHkaEu9)의 연결 주소도 다시 맞춰야 하니, 고치기 전에 먼저 알린다.

## 보안·보호 (2026-11-24)
- `public/_headers`: 보안 헤더 + CSP(`script-src 'self'`). 외부 주소(폰트 CDN, R2 주소)를 새로 쓰면 CSP도 같이 고친다. **R2 사용자 지정 도메인으로 바꾸면 `img-src`·`media-src`의 `https://*.r2.dev`를 새 도메인으로 교체.** 인라인 스크립트는 쓰지 않는다(`public/vt.js`처럼 파일로 둔다. `astro.config.mjs`의 `assetsInlineLimit: 0`이 작은 번들 스크립트의 인라인화를 막는다).
- `/_astro/*` 캐시는 1분(`max-age=60, stale-while-revalidate=86400`)이다. 규칙이 404 응답에도 붙어서, 1년으로 두면 배포가 퍼지는 1~3분 사이에 받은 404가 브라우저에 남아 화면이 깨진다(2026-12-23). 배포 확인은 사이트의 파일이 새 빌드와 같은지로 한다(퍼지는 동안 옛 화면과 섞여 나온다).
- 이미지·영상 우클릭/끌기 방지는 `src/scripts/protect.ts` + `pages.css` 끝부분. **억제용일 뿐 완전한 방어가 아니다**(미디어 주소가 공개라 개발자 도구로는 받을 수 있음). 모달은 프롬프트 영역(`.prompt`)만 텍스트 선택 가능.
- 파비콘: `public/favicon.svg|ico`, `apple-touch-icon.png`(검정 바탕 + 프라이머리 점).
