# 🌐 World Pulse - 실시간 글로벌 데이터 대시보드

실시간 글로벌 데이터를 한눈에 볼 수 있는 웹 대시보드입니다. ISS 위치 추적, 세계 주요 도시의 날씨, 암호화폐 시세, 해커 뉴스 상위 기사를 무료 공개 API를 통해 수집하고 시각화합니다.

![Dashboard](./docs/screenshot.png)

## 주요 기능

- **ISS 추적**: International Space Station의 실시간 위치를 지도에서 확인 (5초 갱신)
- **날씨**: 서울, 도쿄, 뉴욕, 런던, 시드니, 상파울루의 현재 날씨 (10분 갱신)
- **암호화폐**: 시가총액 상위 8개 암호화폐의 가격 및 24시간 변화율 (30초 갱신)
- **해커 뉴스**: Hacker News 상위 20개 기사 (5분 갱신)
- **상태 지시기**: 각 API의 연결 상태를 실시간으로 표시

## 기술 스택

- **언어**: TypeScript
- **번들러**: Vite
- **시각화**: Apache ECharts v6
- **스타일**: CSS (Dark Theme)
- **런타임**: Node.js

## 사용 API

모든 API는 무료이며 인증이 필요 없습니다.

- [Open-Meteo](https://open-meteo.com/) - 날씨 데이터
- [Open Notify](http://open-notify.org/) - ISS 위치 데이터
- [CoinGecko](https://www.coingecko.com/api) - 암호화폐 시세
- [Hacker News](https://news.ycombinator.com/api) - 기사 정보

> **참고**: ISS API는 CORS 정책으로 인해 `https://api.allorigins.win/` 프록시를 통해 호출됩니다.

## 빠른 시작

### 설치

```bash
npm install
```

### 개발 서버 시작

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열면 대시보드를 확인할 수 있습니다.

### 프로덕션 빌드

```bash
npm run build
```

빌드 결과는 `dist/` 디렉토리에 저장됩니다.

### 타입 체크

```bash
npx tsc --noEmit
```

## 아키텍처

```
src/
├── services/         # API 클라이언트 레이어
│   ├── iss.ts        # ISS API 호출
│   ├── weather.ts    # Open-Meteo API 호출
│   ├── crypto.ts     # CoinGecko API 호출
│   ├── hackernews.ts # Hacker News API 호출
│   └── index.ts      # 서비스 익스포트
├── charts/           # ECharts 시각화 컴포넌트
│   ├── iss-map.ts    # ISS 위치 지도
│   ├── weather-chart.ts  # 날씨 차트
│   ├── crypto-chart.ts   # 암호화폐 차트
│   ├── hackernews-chart.ts # 뉴스 순위 차트
│   └── index.ts      # 차트 익스포트
├── types/            # TypeScript 타입 정의
├── main.ts           # 앱 오케스트레이터 (초기화, 갱신 로직)
├── style.css         # 전역 스타일
└── index.html        # HTML 진입점
```

## 데이터 흐름

1. **API 서비스 계층**: 각 API 클라이언트는 타입 정의된 데이터를 반환합니다.
2. **차트 모듈**: 각 차트는 `init()` 함수로 ECharts 인스턴스를 생성하고, `update()` 함수로 데이터를 갱신합니다.
3. **메인 오케스트레이터**: `main.ts`가 서비스 → 차트 → 상태 업데이트 흐름을 조율합니다.
4. **자동 갱신**: 각 데이터 소스별로 설정된 간격으로 주기적으로 갱신됩니다.

## 라이선스

MIT
