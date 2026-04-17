# Bright Eye — Command Center

AI 기반 안과 플랫폼 통합 커맨드 센터 | Next.js 14 + Tailwind CSS

---

## 빠른 시작

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기 → `/dashboard/overview`로 자동 리다이렉트

---

## 기술 스택

| 항목 | 버전 |
|---|---|
| Next.js | 14.2.3 (App Router) |
| React | 18 |
| TypeScript | 5 |
| Tailwind CSS | 3.4 |
| Chart.js | 4.4 |
| Phosphor Icons | 2.1 (CDN) |
| Pretendard | Variable (CDN) |

---

## 프로젝트 구조

```
brighteye-next/
├── app/
│   ├── globals.css              # 디자인 시스템 토큰, 커스텀 애니메이션
│   ├── layout.tsx               # 루트 레이아웃 (폰트, 아이콘 로드)
│   ├── page.tsx                 # / → /dashboard/overview 리다이렉트
│   └── dashboard/
│       ├── layout.tsx           # Sidebar + Header 셸
│       ├── overview/            # 통합 플랫폼 대시보드
│       ├── hospital/            # 병원 대시보드
│       ├── patients/            # 환자 관리 (필터, 검색)
│       ├── ai-diagnosis/        # AI 진단 센터
│       ├── analytics/           # 분석 및 보고서 (Chart.js)
│       ├── diagnoses-hub/       # 진단 허브 (의사 뷰)
│       ├── patient-queue/       # 환자 대기열
│       ├── my-health/           # 나의 건강 (환자 포털)
│       ├── appointments/        # 예약 관리
│       ├── oct-viewer/          # 3D OCT 뷰어 (Coming Soon)
│       ├── data-ingestion/      # 데이터 파이프라인 (Coming Soon)
│       ├── marketplace/         # AI 모델 마켓 (Coming Soon)
│       └── api-mgmt/            # API 관리 (Coming Soon)
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx          # 네비게이션 사이드바 (active 상태)
│   │   └── Header.tsx           # 상단 헤더 (검색, 알림)
│   ├── ui/
│   │   ├── AIQueueItem.tsx      # 실시간 AI 큐 아이템 (progress 애니메이션)
│   │   ├── Badge.tsx            # 범용 배지
│   │   ├── Card.tsx             # 카드 + CardHeader
│   │   ├── KPICard.tsx          # KPI 지표 카드
│   │   ├── RiskBadge.tsx        # 위험도 배지
│   │   └── StatusBadge.tsx      # 상태 배지
│   └── pages/
│       └── ComingSoon.tsx       # Coming Soon 플레이스홀더
└── lib/
    ├── data.ts                  # 더미 데이터 (환자, 의사, 진단, 예약)
    ├── types.ts                 # TypeScript 공유 타입
    └── utils.ts                 # cn() 유틸리티
```

---

## 브랜드 디자인 시스템

### 컬러 토큰

```css
--lime:        #D4FF00   /* 브랜드 라임 — 주요 강조색 */
--lime-hover:  #C2EB00   /* 호버 상태 */
--pink:        #D81B60   /* 브랜드 핑크 — 알림, 위험 */
--dark:        #0F172A   /* 브랜드 다크 — Hero 패널 배경 */
--darker:      #020617   /* 사이드바 배경 */
```

### Tailwind 커스텀 클래스

| 클래스 | 설명 |
|---|---|
| `bg-brand-lime` | #D4FF00 |
| `bg-brand-dark` | #0F172A |
| `bg-brand-darker` | #020617 |
| `text-brand-lime` | 라임 텍스트 |
| `text-brand-pink` | 핑크 텍스트 |
| `rounded-3xl` | 24px 라운드 (카드) |
| `rounded-4xl` | 32px 라운드 |
| `animate-scan-line` | 스캔 라인 애니메이션 |
| `animate-node-ping` | AI 노드 핑 애니메이션 |
| `chart-grid` | 그리드 배경 패턴 |
| `workflow-line` | 점선 워크플로 라인 |

---

## 주요 기능

### 인터랙티브 페이지
- **Patient Management** — 위험도/상태별 필터 탭 + 이름/ID 검색
- **Diagnoses Hub** — 케이스 클릭 시 상세 패널 전환
- **Analytics** — Chart.js 트렌드 라인, 도넛, 바 차트
- **AI Queue** — 2.2초마다 progress 자동 증가 (실시간 시뮬레이션)

### 네비게이션
- `usePathname` 기반 active 사이드바 하이라이트
- Next.js App Router 중첩 레이아웃

---

## 데이터 교체

`lib/data.ts`의 더미 데이터를 실제 API로 교체:

```typescript
// 예시: patients/page.tsx에서
const res = await fetch('/api/patients')
const patients = await res.json()
```

---

## 라이선스

Bright Eye Internal — All Rights Reserved
