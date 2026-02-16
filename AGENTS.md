# Repository Guidelines

## Project Structure & Module Organization
이 저장소는 Vite + React + TypeScript 기반 애플리케이션입니다.
- `src/main.tsx`에서 앱을 부트스트랩하고, `src/App.tsx`에서 Provider와 라우트를 구성합니다.
- `src/pages/`에는 라우트 단위 화면(`Index.tsx`, `NotFound.tsx`)이 있습니다.
- `src/components/`에는 기능 컴포넌트가 있고, `src/components/ui/`에는 재사용 가능한 shadcn 스타일 UI 프리미티브가 있습니다.
- `src/hooks/`에는 재사용 훅, `src/lib/`에는 유틸리티, `src/assets/`에는 번들 대상 이미지가 있습니다.
- `public/`은 `favicon.ico` 같은 정적 파일을 그대로 제공하는 경로입니다.
- 테스트는 `src/test/` 및 소스 파일 인접 경로에 `*.test.ts(x)` 또는 `*.spec.ts(x)` 형태로 작성합니다.

## Build, Test, and Development Commands
- `npm install`: 의존성을 설치합니다.
- `npm run dev`: HMR이 활성화된 로컬 개발 서버를 실행합니다.
- `npm run build`: `dist/`에 프로덕션 빌드를 생성합니다.
- `npm run build:dev`: 개발 모드 빌드를 생성해 빌드 결과를 점검합니다.
- `npm run preview`: 빌드된 결과를 로컬에서 미리 확인합니다.
- `npm run lint`: 저장소 전체에 ESLint를 실행합니다.
- `npm run test`: Vitest를 1회 실행합니다(CI 모드).
- `npm run test:watch`: Vitest를 watch 모드로 실행합니다.

## Coding Style & Naming Conventions
- TypeScript와 React 함수형 컴포넌트를 사용합니다.
- 기존 포맷을 따릅니다: 2칸 들여쓰기, 세미콜론, 큰따옴표.
- 컴포넌트/페이지 파일명은 PascalCase를 사용합니다(예: `HeroSection.tsx`).
- 공용 UI 프리미티브와 훅 파일은 기존 lowercase/kebab 패턴을 따릅니다(예: `button.tsx`, `use-mobile.tsx`).
- 가독성이 좋아지는 경우 `src` 경로 임포트에 `@/` 별칭을 사용합니다.
- PR 생성 전 `npm run lint`를 반드시 실행합니다.

## Testing Guidelines
- 테스트 프레임워크는 Vitest이며 `jsdom` 및 Testing Library를 사용합니다(`src/test/setup.ts`).
- 렌더링 결과와 사용자 상호작용 중심의 동작 기반 테스트를 우선합니다.
- 테스트 파일명은 `*.test.tsx` 또는 `*.spec.tsx`를 사용하고, 테스트 데이터는 최소한으로 유지합니다.
- 변경 사항 제출 전 로컬에서 `npm run test`를 실행합니다.

## Commit & Pull Request Guidelines
아직 확립된 커밋 이력이 없어, 앞으로는 Conventional Commits를 기준으로 사용합니다.
- 커밋 형식: `type(scope): summary` (예: `feat(nav): add sticky header links`)
- 커밋은 하나의 목적에 집중하고 원자적으로 유지합니다.
- PR에는 변경 내용, 변경 이유, 테스트/린트 결과, UI 변경 시 스크린샷을 포함합니다.
- 관련 이슈/작업 항목이 있으면 함께 연결합니다.

## Security & Configuration Tips
- 비밀값은 커밋하지 말고 로컬 환경 변수 파일로 관리합니다.
- 클라이언트에 노출되는 환경 변수는 Vite 규칙(`VITE_` 접두사)을 따릅니다.
