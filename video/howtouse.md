# 쇼츠용 스톡 영상 다운로드 가이드

Pexels API를 사용해 쇼츠 대본에 맞는 세로형 스톡 영상을 자동 다운로드합니다.

## 1. 최초 1회 설정

### 1-1. Pexels API 키 발급 (무료)
1. https://www.pexels.com/api/ 접속
2. 가입 또는 로그인
3. "Your API Key" 복사

### 1-2. `.env` 파일 작성
프로젝트 루트(`D:\0. LAMP\텐트깔끄미\`)에 `.env` 파일 생성:

```
PEXELS_API_KEY=발급받은_키_붙여넣기
```

> `.env`는 `.gitignore`에 포함되어 있어 git에 커밋되지 않습니다.

### 1-3. 의존성 설치
```bash
npm install
```

## 2. 사용 방법

### 2-1. 대본 작성
`output/YYMMDD/shorts_script_YYMMDD.md` 형식으로 대본 저장.
대본의 "비주얼(화면)" 컬럼이 영상 검색의 기준이 됩니다.

### 2-2. 검색 쿼리 수정
`scripts/download_pexels_videos.js` 파일의 `QUERIES` 배열 수정:

```javascript
const QUERIES = [
  { id: '01', q: 'spring camping tent',     orientation: 'portrait' },
  { id: '02', q: 'yellow pollen fabric',    orientation: 'portrait' },
  // ... 14개 항목
];
```

- `id`: 파일명 접두사 (정렬용, 두 자리 숫자 권장)
- `q`: 영문 검색어 (Pexels는 영어 검색이 가장 결과가 많음)
- `orientation`: `portrait`(세로/쇼츠), `landscape`(가로), `square`(정사각)

### 2-3. 실행
```bash
node scripts/download_pexels_videos.js YYMMDD
```

예: `node scripts/download_pexels_videos.js 260503`

날짜 인자를 생략하면 오늘 날짜(YYMMDD)로 자동 설정됩니다.

## 3. 출력 결과

`video/YYMMDD/` 폴더에 다음 파일들이 생성됩니다:

```
video/260503/
├── 01_spring_camping_tent.mp4
├── 02_yellow_pollen_fabric.mp4
├── ...
├── 14_sunset_camping_nature.mp4
└── CREDITS.txt           # 라이선스 및 작가 출처 정보
```

- 화질: HD 우선, 없으면 SD
- 최고 해상도 자동 선택 (보통 1080×1920 ~ 2160×3840)
- 세로형(portrait) 결과 우선, 없으면 일반 결과 사용

## 4. 라이선스

- **Pexels License** (https://www.pexels.com/license/)
- 상업용 무료, 출처 표기는 의무는 아니지만 권장
- `CREDITS.txt`에 자동으로 작가/출처 기록됨

## 5. 자주 쓰는 검색어 팁

| 의도 | 추천 검색어 |
| :--- | :--- |
| 캠핑 풍경 | `camping tent landscape`, `outdoor camping nature` |
| 꽃가루/먼지 | `pollen close up`, `dust particles macro` |
| 세탁/청소 | `fabric washing`, `high pressure cleaning`, `laundry detergent` |
| 사람 반응 | `person sneezing`, `frustrated camper`, `happy family outdoor` |
| 디테일 샷 | `water beading fabric`, `waterproof spray`, `mold removal` |

> 한국 캠핑 컷이 부족할 때는 `Asian family camping`, `korean tent` 등으로 시도.

## 6. 결과가 부족할 때

Pexels에 적합한 영상이 없으면 다음 사이트 병행 추천:

- **Pixabay Videos** (https://pixabay.com/videos/) — 무료, API 있음
- **Mixkit** (https://mixkit.co/free-stock-video/) — 무료, 다운로드만
- **Envato Elements** (유료 구독)
- **Storyblocks** (유료 구독)
