# MADE.LOG 인수인계 (2026-11-26 기준, 2026-11-29 로컬 경로 변경·버튼 hover 반영)

새 세션(Claude Code든 claude.ai 채팅이든)에서 이어서 작업할 때 가장 먼저 읽는 문서. 사이트 규칙과 결정의 원본은 **저장소의 `CLAUDE.md`** 이고, 이 문서는 현재 상태·작업 방식·남은 일을 모은 요약이다. 둘이 다르면 `CLAUDE.md`와 실제 파일이 우선이다. **작업을 마치면 이 문서의 상태·남은 일을 갱신하고 함께 커밋한다.** (2026-11-29까지는 claude.ai 프로젝트 문서였고, 이제 이 파일이 원본이다.)

## 1. 한눈에
- **MADE.LOG**: AI로 만든 영상·이미지 작업물을 보관·전시하는 개인 포트폴리오 아카이브(프롬프트 공유 사이트 아님, 프롬프트는 있을 때만 표시). 정적 Astro 7 사이트, 한국어 UI.
- **공개 주소**: https://madelog.oaomov.workers.dev (Cloudflare Workers 정적 자산). 도메인은 없고 구입 계획도 아직 없음.
- **저장소**: GitHub `TEENTAK/madelog`(비공개). `main`에 push하면 Workers Builds가 자동 배포.
- **미디어**: Cloudflare R2 버킷 `madelog-media`(r2.dev 공개 주소는 `.env.production`). 코드 push와 별개로 `npm run upload-media -- madelog-media`로 올림(바뀐 파일만).
- **로컬 폴더**: Mac `/Users/takteen/Documents/AI Creative-Storage/GitHub/madelog` (2026-11-29 `AI Creative-Storage/madelog`에서 `Documents/GitHub/madelog`로 옮겼다가 2026-12-12 지금 위치로 이동. 스크립트는 모두 repo 기준 상대 경로라 수정 없음). 원본 작업물은 그대로 `/Users/takteen/Documents/AI Creative-Storage/IMAGES`, `VIDEO`에 있음(원본 폴더는 지우지 않음).
- **디자인 시스템 캔버스**: https://claude.ai/artifact/CxnTjqXNmwsRDjzBHkaEu9 (slug `60de72ee-8da8-4725-91eb-aab03e6f487c`, Design 타입). v2.0(2026-12-23). 사이트의 `src/styles/design-system.css`와 `src/styles/pages.css`를 그대로 업로드(upload_asset)해 아트보드 `<link>` 두 개로 연결한다. CSS를 고치면 새로 올리고 그 파일을 쓰는 아트보드 17개의 `/_blob/…` 주소를 바꿔 publish_files(patch)한다. 현재 blob: design-system `/_blob/8afb00858b5f937c5162305ae3c0dd24`, pages `/_blob/a0d29f707c6c490c731245dd4fcf4023`. 사진 자리(`.g1~.g4`)·안내문(`.note`)·상태 미리보기(`.is-hover` 등)는 사이트 CSS에 없고 각 아트보드의 `<style>`에 있다. 모바일 아트보드는 폭 600 규칙을 `<style>`에 따로 적어 두었으니 `pages.css`의 휴대폰 규칙을 바꾸면 함께 고친다. 아트보드 높이는 약 8000px까지만 그려져 디자인 시스템을 두 판(DesignSystem 토큰·버튼, DesignSystem2 컴포넌트)으로 나눴다. 옛 히어로 시안(HeroMotion1·1B·1C·2·3·D1·D3)은 이 CSS를 쓰지 않는 기록이다. 캔버스 화면에서 직접 고친 내용이 있을 수 있으니 다시 만들지 말고 읽은 뒤 고친다.

## 2. 현재 상태 (2026-11-26 모두 push·배포 확인)
- 2026-12-26: EP16 「우리 트리」(`fantasy-episode-ep16-our-tree`) 추가 — 클립 17·키프레임 20(프롬프트 모두 포함), 미디어 R2 업로드. 완성본은 한글+영어 자막, 웹용 재인코딩. 포스터·미리보기는 자막 없는 화면.
- 2026-12-26: EP12~15 키프레임 프롬프트 22장 추가(EP12 1·EP13 5·EP14 6·EP15 10). 제작 기록으로 짝이 확인된 것만 원문 그대로 넣었고 나머지 22장은 비워 둠: EP12 C06 외 전부, EP13 C02·C03A·C03B·C04B·C05·C06, EP14 C04·C05·C06·C06C·C08, EP15 C08-START. `new-work`가 `prompts/keyframe-*.txt`를 자동으로 연결하고 빠진 장을 알리도록 고침.
- 2026-12-25: 푸터 이메일을 SNS 활동용 `oaomov.films@gmail.com`으로 교체(`src/site.ts`). SNS 계정명은 OAO.MOV. 사이트 주소도 Cloudflare 계정 서브도메인을 `oaomov`로 바꿔 `madelog.oaomov.workers.dev`가 됐다(`astro.config.mjs`·`public/robots.txt`). 이전 workers.dev 주소는 더 열리지 않는다. Search Console은 새 주소로 등록돼 있지 않으며, 도메인을 살 때 그 주소로 한 번에 등록한다(그 전에는 필요 없음).
- 2026-12-24: EP15 「거기 있지?」(`fantasy-episode-ep15-are-you-there`) 추가 — 클립 9·키프레임 11(클립 프롬프트 포함), 미디어 R2 업로드. 완성본은 웹용 재인코딩, 포스터는 자막 없는 프레임.
- 2026-12-24: 날짜가 같은 작품의 순서 수정 — `getWorks`가 같은 날짜면 EP 번호가 큰 것을 앞에 두고, 영상 탭(`list.ts`)은 서버 순서를 그대로 쓴다(오래된순은 정확히 반대).
- 2026-12-24: 전체 탭 Stills 이미지가 안 보이던 오류 수정 — `.stills .tile__m` 높이가 0이던 것(화면 v2에서 생김), 휴대폰 가로 이미지 칸은 3:2로. 캔버스도 새 `design-system.css`로 맞춤(아트보드 17개).
- 2026-12-24: EP14 「안 닮았는데」(`fantasy-episode-ep14-not-alike`) 추가 — 클립 8·키프레임 11(클립 프롬프트 포함), 미디어 R2 업로드.
- 2026-12-23: **화면 v2**(브랜치 `design-v2`, 사용자 승인 후 배포) — 전체·영상·이미지·상세·404 화면과 디자인 시스템 v2.0. 결정은 `CLAUDE.md`의 "화면 v2" 참고. 메뉴·주소·기능은 그대로, 모델 이름 띠·터치 기기 이미지 캡션은 뺌. 스크롤 모션·오프닝(문구 속 프레임 → 대표 영상)·숫자 세기는 v2 방식으로 새로 만듦(`hero-scroll.ts`·`hero-intro.ts`). 새로 생긴 것: 복사 알림, 영상·이미지 오류 안내와 다시 시도, 긴 설명 접기, 이전·다음 썸네일. 아래 목록의 v1 화면 설명은 옛 기록이다.
  - 남은 일: Safari·실제 휴대폰 확인, PR 20(`phase1-fixes`)은 헤더 보안·도구 버전만 남기고 히어로·플레이어 수정은 v2로 대체됨.
  - 로컬 worktree에는 `public/media`가 없어 `.env`에 `PUBLIC_MEDIA_BASE_URL`(공개 R2 주소)을 넣고 `npm run dev`로 본다.
- 2026-12-23: 갤러리(Fantasy·Muse) 이미지를 `/images/`에 올리고 내리는 규칙을 `CLAUDE.md`에 추가(채팅에서 "담아 둔 것 올려줘/내려줘"로 실행, 스크립트 없음). 새 메뉴 없이 태그(스타일 `실사`·테마, 캐릭터 이름은 붙이지 않음)로 구분. Aeri 화보는 `미니어처` 한 태그로 통일(별도 PR). **아직 해야 할 일**: ① (화면 v2에서 완료) `/images/` 태그 칩을 스타일/테마로 묶기 ② 첫 실제 업로드 때 규칙대로 되는지 점검.
- 2026-12-23: 디자인 리뷰 반영(브랜치 `design-polish`, 배포 전) — 영상 목록을 `.vgrid` 고정 열(모바일 1열)로, 레퍼런스 카드를 16:9 `contain`으로, 이미지 모달의 접힌 프롬프트를 남는 높이까지 확대. 자막 박힌 썸네일 3건(내 자리·갑옷 수리·둘 중 하나는 가짜)은 컷 선택 대기.
- 2026-12-23: EP13 「흉내」(`fantasy-episode-ep13-mimic`) 추가 — 클립 7·키프레임 11(클립 프롬프트 포함), 완성본은 웹용 재인코딩(17→10.8MB), 포스터는 자막 없는 프레임.
- 2026-12-17: EP12 「내 자리」(`fantasy-episode-ep12-my-seat`) 추가 — 클립 18·키프레임 19(프롬프트 포함), 미디어 R2 업로드.
- 2026-12-18: EP12 v2로 교체(11컷·38.8초, 키프레임 11, 클립 11, 프롬프트 11) — 콘텐츠만 PR, **R2 업로드는 사용자 확인 후**(`npm run upload-media -- madelog-media`, 이전 v1 클립 12~18·키프레임 c12~c18은 R2에 남아 있음).
- 2026-12-16: EP11 「눈 감아」(`fantasy-episode-ep11-close-your-eyes`) 추가 — 클립 14·키프레임 13(프롬프트 포함), 미디어 R2 업로드.
- 2026-12-15: EP10 「갑옷 수리 맡긴 날」(`fantasy-episode-ep10-armor-repair-day`) 추가 — 클립 8·키프레임 12(소리만 쓴 클립은 제외), 미디어 R2 업로드.
- 2026-12-12: EP09 「둘 중 하나는 가짜」(`fantasy-episode-ep09-one-is-fake`) 추가 — 클립 17·키프레임 16(캐릭터 시트·스토리보드는 사이트에 올리지 않음, 사용자 결정), 미디어 R2 업로드. `new-work.mjs`가 libwebp 없는 ffmpeg에서도 sharp로 webp를 만들도록 고침.
- 영상 작품 4개(aeri-jealousy, owner-gets-fired, summer-festival-romance, our-season). `our-season`는 Part 1 클립 1~3만 Google Flow에서 프롬프트 원문을 가져와 `refs`와 연결함(2026-12-24). Part 1 클립 4·5와 Part 2 클립 1~4는 그 Flow 프로젝트·휴지통에 없어 비워 둠. 대표(featured) 영상은 our-season.
- 이미지 64장: 예전에 Notion DB에서 가져온 `character` 사진(Notion 가져오기는 2026-12-23부터 쓰지 않음, `content/images/20261001-01..64.md`, GPT Image 2.0).
- 구현: 공유 뷰어 모달(`#해시`, 열기·닫기 애니메이션, 이미지 크로스페이드, 모바일 스와이프 좌우·아래 닫기), 히어로 스크롤 모션(1240px 이상, 트랙 240svh), 히어로 대표 영상(`hero-video.ts`: 무음 자동재생, 영상 영역 = 재생/일시정지, 소리 아이콘·상세 보기, 모델 태그만), 카드·대표 영상 → 상세 플레이어 페이지 전환(Cross-document View Transitions, `public/vt.js`), 카운터, 영상 리스트(8개씩), 이미지 리스트(masonry, 12개씩, 칩·검색·정렬·리소스 토글, 필터가 주소에 반영 `?model=&tag=&q=&sort=old&res=1`), 결과 없음 "필터 초기화", 404 페이지(`not_found_handling: "404-page"`), `/images.json` 분리, 프롬프트 아코디언(6.10b `.acc`), 클립 첫 프레임 썸네일, 레퍼런스 표시 이름, 헤더 흐림, 모바일 칩 가로 스크롤, 호버 미리보기 150ms 지연, 마퀴 화면 밖 정지, 터치 눌림, 미디어 저장 억제, 업로드 스크립트(`upload-media.mjs`, 바뀐 파일만).
- 디자인 시스템 v0.8 세부: 태그 글자색 = 배경 파스텔과 같은 색상 각도 L≈0.45(`--tag-<이름>-ink`, 대비 6:1 이상, 모델 태그 #5E5E5B), 태그 높이 25px(위 7·아래 6px). 알약형(태그·칩·필·더 보기) 오른쪽 여백 +1px 시각 보정(실측은 좌우 같지만 한글 끝 글자 세로획 때문에 좁아 보임).
- 디자인 시스템 v1.1(2026-11-29): 버튼 hover는 면 색을 바꾸지 않고 뒤로 그림자(`--sh-hover`·`--sh-hover-ink`·`--sh-hover-primary`·`--sh-hover-glass`), press는 scale .96 + 그림자 줄어듦(`--sh-press`). 칩·필·주 버튼·닫기·영상 창 버튼 공통, 터치 기기는 그림자 없음. 회색 면 hover는 비활성처럼 보인다는 사용자 피드백으로 바꿈.
- 작품 상세(2026-11-29): 클립 카드 썸네일은 영상 카드와 같은 hover(들어올림 + 이미지 확대), 레퍼런스 썸네일도 같은 hover(들어올림 + 확대). 썸네일 `<img>`에 공통 `.im` 클래스를 붙여 디자인 시스템 규칙을 그대로 씀.
- 전체 탭(2026-11-29): 히어로 아래·마퀴 아래 회색 구분선 삭제, 섹션 제목 옆 "영상/이미지 전체 보기 →" 링크는 평소 밑줄 없이 hover·포커스 때만 밑줄(`pages.css`). 영상·이미지 목록 히어로의 아래선과 푸터 이메일 밑줄은 유지.
- 디자인 시스템 v1.2(2026-11-29): 장르 태그는 장르마다 다른 색(`content/tags.yaml`) — 시트콤 peach · 애니메이션 sky · VLOG mint(기존 유지) · 로맨스 rose · 코미디 butter · 판타지 lavender · SF aqua(새) · 일상 sand · 드라마 orchid(새). lime(primary와 비슷)·periwinkle(lavender와 23°)은 장르에 쓰지 않음. 새 장르는 빈 색상 영역(예: 초록 H≈135)에 같은 규칙으로 새 색을 만든다.
- 사용자 판단: 이미지 썸네일 파일·히어로 전용 숏클립은 만들지 않음(리소스·관리 부담). ※ 이후 Claude Code 세션에서 `npm run thumbs`(목록용 `-sm.webp`, 클립 첫 프레임)가 추가됨 — 최신 기준은 `CLAUDE.md`.

## 3. 사용자 선호와 규칙
- 한국어로 대화하고 기술 용어는 영어를 병기. 풀이 과정은 최소화. 무조건 긍정하지 말고 필요하면 질문.
- **R2 저장 용량은 9GB를 넘기지 않는다**. 큰 미디어를 추가하기 전에 현재 용량을 먼저 알린다. 웹용 변환본만 올림.
- 작품 데이터의 `model`에는 실제 버전.
- 로그인·비밀번호·결제·권한 승인은 사용자가 직접 한다.
- 영상은 원본보다 크게 확대 재생하지 않는다. NEW 태그는 쓰지 않는다. About·이메일 수집·로그인·관리자 화면·다국어는 만들지 않는다.

## 4. 작업 방식
- **Claude Code(Mac)**: 이 폴더에서 바로 작업. `CLAUDE.md`를 자동으로 읽으니 이 문서도 함께 확인.
- **claude.ai 채팅**: Mac 연결(`device_bash`)로 이 폴더를 다룬다(상위 `~/Documents/AI Creative-Storage/GitHub`를 연결하면 VM에서는 `$HOME/mnt/GitHub/madelog`). VM은 Linux라 Mac용 `node_modules`로는 빌드가 안 된다. 삭제는 세션마다 `device_request_delete_permission` 허락 필요(zip 덮어쓰기도 삭제가 필요해 매번 새 이름으로 만들고 끝나면 지움).
  - 빌드·화면 검증은 클라우드에서: Mac에서 `zip -qr _stage.zip . -x 'node_modules/*' 'dist/*' 'media-local/*' 'originals/*' '.astro/*' '.git/*' '.env' '_stage*.zip'` → `device_stage_files` → 풀어서 `npm ci`. 이후엔 바뀐 파일만 zip해 덮어쓴다. `.env.production`을 잠시 빼고 빌드하면 로컬 `/media`로 영상·이미지까지 Playwright 확인 가능.
  - Playwright: 기본 headless shell은 View Transitions를 안 하므로 `chromium.launch(channel='chromium')`. 글꼴은 사이트가 직접 내려주므로(public/fonts) 따로 준비할 필요 없음.
  - Mac 터미널 명령(`npm run dev/deploy/upload-media`, `git push`)은 사용자가 직접 실행.
- 미디어 주소는 `src/lib/media.ts`를 통해서만 만든다.

## 5. 남은 일과 후보
### 디자인 시스템 정리 계획 (2026-11-29, LINE·G마켓 디자인 시스템 참고 검토 결과)
순서대로 한 단계씩, 단계마다 커밋. 끝난 단계는 [x].
- [x] 1단계(v1.3): 안내 문구 대비(`::placeholder`=`--muted`), 미디어 검은 바탕 `--media-bg` 통일
- [x] 2단계(v1.4): 줄 간격 토큰 `--lh-none·display·title·heading·body·prose`(1·1.05·1.15·1.3·1.7·1.85) + 겹침 순서 토큰 `--z-under·1·2·header·modal·modal-top`(-1·1·2·5·100·110). 히어로 장식 글자 `.hero-ghost`(.77)만 예외로 숫자 유지
- [x] 3단계(v1.5): 반경 토큰 `--r-xs·sm·md·lg·xl`(6·10·14·18·24)·`--r-pill`·`--r-round` + 반투명 색 토큰 `--overlay-dim(-soft)`·`--scrim(-strong·-soft)`·`--label-dark`·`--glass-bg·fill·line(-soft)`·`--header-bg(-blur)`·`--sh-media`. 숫자로 남은 것: 히어로 흰 페이드 그라데이션(장식), 뷰어 안 회색 고정색(#ccc·#888·#3a3a3a·#ddd, 6단계에서 정리)
- [x] 4단계: 간격 토큰 `--sp-1~24`(4·8·12·16·20·24·32·40·48·56·64·72·80·96)
  - [x] 4a(v1.6): 토큰 정의 + 공통 컴포넌트(design-system.css) 적용. 예외(숫자 유지)는 버튼·태그·배지 안쪽 여백, 누름 영역 inset, 가운데 정렬용 음수 margin, 1~3px 시각 보정, 영상 창 태그 top 18px
  - [x] 4b: 페이지 배치(pages.css) 토큰화. 각 .astro에는 인라인 간격 없음. 예외: 히어로 스크롤 모션 좌표(HERO-MOTION-SPEC), 라벨 안쪽 여백, 누름 영역 inset, 포커스 링용 2px, 1~2px 보정
- [x] 5단계(v1.7): 6.17 STATE — 비활성(`disabled`/`aria-disabled`: 면 `--disabled-bg`, 글자 `--disabled-fg` #A3A3A0, hover·그림자·눌림 없음, 주 버튼도 회색 면)·로딩(`aria-busy`: 문구 앞 회전 표시 `::after`, 누름 막음). 알약 버튼·닫기·영상 창 버튼 공통. "더 보기" 전용이던 로딩 규칙을 공통으로 옮김. 캔버스 상태 정의 아트보드에 예시 추가
- [x] 6단계(v1.8): 옛 이름 토큰 삭제(`--caption`·`--ink2`·`--ink3`·`--r`·`--lime`·`--lav`·`--peach`·`--sky` → `--muted` 등, 사이트·캔버스 모두), 어두운 바탕 위 색 토큰(`--on-dark`·`--on-dark-2`·`--on-dark-muted`·`--dark-sf`·`--dark-line`)·`--switch-off`·`--dot`. 캔버스 디자인 시스템 아트보드의 Shape & space를 토큰 표 3구역(Space / Radius·Line height / Overlay·Layer·State)으로 교체(값은 CSS 변수를 직접 읽어 자동 동기화). 숫자로 남은 색: 시안 전용 자리표시(.g1~.g4·.dim), 마스크 알파 #000, 히어로 장식 글자 윤곽
- 계획 완료(2026-11-29). 새 컴포넌트·값은 위 토큰을 먼저 쓰고, 없으면 토큰을 추가한 뒤 쓴다.
- [x] v1.9 역할별 컴포넌트 통일(2026-11-29): 같은 역할인데 페이지마다 따로 만든 모양을 디자인 시스템 컴포넌트로 합침. 원칙: **같은 역할 = 같은 컴포넌트, pages.css 는 위치·간격·열만**.
  - `.lift`(6.4b): 썸네일 hover 공통(영상 카드·클립·레퍼런스·이미지 타일 — 타일도 이제 떠오름). 터치 기기·모션 줄이기 규칙도 여기 한 곳. pages.css 의 `.refbtn` 복사본·터치 예외 목록 삭제
  - `.link`(6.1c): 낮은 위계 이동 링크(전체 탭 '영상/이미지 전체 보기', 상세 '← 작품 목록'). 본문 글꼴 14px + 화살표 아이콘, hover 때 진해짐·밑줄·화살표 3px 이동. `.mono back`·`.sec-h .mail` 삭제(.mail 은 푸터 메일 주소 전용)
  - `.btn-icon`(6.1b): 원형 아이콘 버튼(닫기·뷰어 화살표·히어로 ↓). `--lg`·`--glass`. `.close`·`.arr` 는 위치만
  - `.sec-h`(6.0): 섹션 제목을 디자인 시스템으로. 상세 References·Video Clip 에도 개수 표시
  - `.pill--lg`: '더 보기'는 영상·이미지 모두 보조 버튼 lg(이미지는 라임 → 흰 버튼), '다시 시도'는 선택 칩(.chip.on) 대신 보조 버튼, 404 보조 버튼 크기 통일
  - 히어로 ↓ 버튼: 누르면 스크롤 모션을 지나 Films 섹션으로 이동(+제목에 포커스)
- [x] 터치 기기 이미지 제목(2026-11-29): hover 가 없는 기기는 이미지 아래 한 줄 캡션(제목, 13px, 말줄임)으로 항상 표시. 이미지 위 어두운 오버레이 없음, 모델·날짜는 뷰어에서. 마크업 `a.tile > span.tile__m > img` (윤곽선·긴 이미지 자름 그라디언트·스켈레톤은 터치에서 .tile__m 기준). 탭 후 hover 가 남아 제목이 사라지던 pages.css 규칙 삭제
- [x] 글꼴 직접 제공(2026-11-29): jsDelivr(Pretendard)·Google Fonts(Inter Tight·Geist Mono) 대신 `public/fonts/<글꼴>-<버전>/`에서 내려줌. `src/styles/fonts.css`(Base.astro 가 가장 먼저 import). Pretendard Variable 1.3.9 dynamic subset 92조각(쓰인 글자 조각만 받음), Inter Tight 700·800·Geist Mono 400·500 라틴(fontsource 5.3.0). Inter Tight 800(로고·제목) preload. `/fonts/*` 1년 캐시(immutable, 버전 폴더), CSP 에서 외부 글꼴 주소 삭제(style-src·font-src 'self'). 라이선스 OFL 1.1 각 폴더. 합계 3.2MB(저장소), 페이지당 실제로 받는 건 17~18파일
- [ ] 목록 히어로(영상·이미지) 오른쪽 빈 공간 — 보류, 사용자 재검토 중(2026-11-30). 숫자 패널(A안)은 "시스템적"이라 되돌림(원래 모양: 서브카피 + 빈 오른쪽). 조건: 전체 탭과 다른 구도, 영상·이미지 목록 공통 레이아웃, 감각적인 느낌.
  - 보류 후보: 글자 속 장면(제목 글자 안에 미리보기 영상/대표 이미지) / 목차(작품 제목을 크게 나열, 올리면 장면이 떠오름, 추천) / 꽉 찬 한 단어(FILMS·STILLS 윤곽선) / 문장→장면(프롬프트 타이핑 + 프레임 선명해짐) / 뷰파인더 / 필름 리더 카운트다운 / 장면의 색 띠
  - 폐기: 필름 스트립, 라이트 테이블, 모자이크 띠(성능), 가운데 표제(감각 약함)
- [x] v1.10 스크롤 등장 효과(.rv) 삭제(2026-11-30): 카드·이미지 타일이 스크롤 때 떠오르던 효과를 없애고 바로 보이게. 이유: 썸네일마다 움직여 산만함, 화면 아래쪽 카드가 늘 반투명, Safari 미지원으로 브라우저마다 다름. 스스로 움직이는 연출은 전체 탭 첫 진입 한 번 + 히어로 스크롤 모션만(디자인 시스템 7.1 모션 원칙). hover·열기·닫기 등 반응 모션은 그대로. VideoCard 의 `reveal` prop 삭제
- [x] 모바일 성능 측정(PageSpeed Insights, 2026-11-29, 홈·모바일): 성능 76 · 접근성 100 · 권장사항 100 · 검색엔진 최적화 100. FCP 0.9s, LCP 6.9s, TBT 0, CLS 0. 원인: 대표 영상 완성본(final.mp4 15MB)이 휴대폰에서도 자동재생되며 포스터(LCP)와 대역폭을 다툼(전체 전송 16MB).
  - 수정: `hero-video.ts` — 휴대폰 폭(767px 이하)·느린 회선(2g/3g)·데이터 절약·모션 줄이기에서는 자동재생 안 함(포스터 + 재생 버튼, 누르면 재생). 데스크톱 자동재생도 load 이후에 받기 시작.
  - 재측정(배포 후): 전송량 16MB → 약 1.2MB(영상 빠짐), 점수 75·LCP 6.8s 그대로. LCP 이미지(포스터) 자체는 0.85s 안에 받지만, 느린 4G 시뮬레이션에서 아래쪽 썸네일·Stills 이미지 16장(약 1MB)과 대역폭을 나눠 늦게 잡힘. 추가 수정: 전체 탭 Films 카드 eager → lazy, 첫 화면 밖 썸네일·타일에 fetchpriority="low".
  - 재측정: 77, Speed Index 4.0→2.6s, LCP 6.6s. LCP 분석의 '요소 렌더링 지연' 960ms = 진입 연출에서 영상 창이 투명(opacity 0)으로 시작해 늦게 보이는 것 → 영상 창만 투명도 없이 올라오는 연출(hm-rise)로 변경.
  - 최종(2026-11-29 23:32): 성능 88, FCP 0.9s, LCP 3.6s(좋음 기준 2.5s), CLS 0, 전송 약 1.2MB. 측정마다 ±수 점 흔들림. 더 줄이려면: 이미지 타일 320w 사본(thumbs.mjs + 업로드), 첫 화면 밖 이미지 로드를 더 늦추기.
  - 남은 참고(급하지 않음): 이미지 타일은 640w 사본 하나라 화면 표시(약 320px)보다 큼(절감 추정 670KB, 320w 사본을 thumbs.mjs 에 추가하면 해결) / R2 캐시 1일(upload-media.mjs CACHE, 늘리려면 다시 올려야 함) / 머리의 vt.js·hm-intro.js 는 첫 페인트 전에 돌아야 해서 그대로.
  - 참고: 사용자 Mac 에는 Pretendard 가 설치돼 있어 브라우저가 웹 글꼴 대신 설치된 글꼴을 쓴다(방문자는 public/fonts 를 받음).
- [x] 검색 노출(2026-11-29): 모든 페이지 `<link rel=canonical>`·`og:url`·`twitter:card`(대표 이미지 있으면 large), og:image 절대 주소, 404 는 `noindex`. `/sitemap.xml`(목록 3 + 작품 상세, lastmod = 작품 날짜, 빌드 때 자동 생성), `public/robots.txt`. Cloudflare 정적 자산이 `/videos` → `/videos/` 로 307 넘기는 것을 확인해 사이트 안 링크·canonical·sitemap 을 모두 끝 슬래시 형태로 통일(클릭마다 있던 넘김 한 번이 사라짐). 도메인을 바꾸면 astro.config `site` 와 robots.txt 의 Sitemap 주소를 같이 바꾼다. Google Search Console(**옛 주소 `madelog.teentak.workers.dev`로 한 기록. 새 주소 `madelog.oaomov.workers.dev`는 아직 등록하지 않음**): URL 접두어 속성 추가, 소유권 확인은 Base.astro 의 `google-site-verification` 메타 태그(지우면 확인이 풀림) → 소유권 확인 완료(2026-11-29, HTML 태그 방식), sitemap.xml 제출(첫날 상태 '가져올 수 없음'은 새 속성에서 흔함, 며칠 뒤 다시 볼 것). 홈 '색인 생성 요청'은 Google 쪽 오류로 실패 — 하루 뒤 URL 검사에서 다시 요청. 네이버 서치어드바이저는 브라우저 도구로 접근이 막혀 사용자가 직접 등록(같은 방식의 `naver-site-verification` 메타 태그를 Base.astro 에 추가)
- 검토 후 유지(2026-11-30, 사용자 결정): 칩 테두리·라임 주 버튼 대비(1.2:1, 글자가 버튼임을 알려 주므로 위반 아님, 3:1로 올리면 무거워짐) / 정렬 버튼은 칩 모양 그대로.
- 보류: 칩 글자 수 제한 / 컬럼 그리드 규칙 / 이미지 타일 320w 사본.
- 도메인 구입 전까지 보류: Search Console 새로 등록(속성 추가·소유권 확인·sitemap 제출·홈 색인 요청), 네이버 서치어드바이저 등록. 해당 없음: 다크 모드, 다국어.

### 그 밖의 후보
1. `npm run upload-media -- madelog-media --init` 한 번(실행 여부 미확인).
2. 검토 스킬 후보(설치는 사용자 판단): anthropics/knowledge-work-plugins `accessibility-review`, vercel-labs/agent-skills `web-design-guidelines`. 서드파티 스킬은 SKILL.md·스크립트를 읽고 설치. (`webapp-testing`용 Playwright는 설치됨 — `CLAUDE.md` 참고)
3. (완료 2026-11-30) 키프레임 4B 비율 표기 434:145 → 3:1, new-work.mjs 비율 이름에 3:1·2:1·4:5 등 추가. (애리의 질투 레퍼런스 이름 "남자"·"여자"는 정식 명칭으로 확정, 2026-11-29)
4. 코드: Inter Tight·Geist Mono 직접 호스팅, masonry "가장 짧은 열" 배치, hero-motion 레이아웃 읽기 캐시, `nav` 전역 선택자 축소, hover 규칙 `@media(hover:hover)`로, 파일명 버전화 후 R2 캐시 연장.
5. (완료) 스크롤 등장(.rv) 삭제 — v1.10.
6. 도메인 구입 시: R2·Workers 사용자 지정 도메인, `site`·`.env.production` 변경.

## 6. 자주 쓰는 명령
```
cd ~/Documents/"AI Creative-Storage"/GitHub/madelog
npm run dev                                       # http://localhost:4321
npm run build
npm run upload-media -- madelog-media --dry       # 올릴·지울 파일 목록만
npm run upload-media -- madelog-media             # 바뀐 파일만 R2로 (9GB 초과 시 중단)
npm run upload-media -- madelog-media --prune     # 로컬에서 지운 파일을 R2에서도 삭제
git add . && git commit -m "메시지" && git push    # push하면 자동 배포
```
