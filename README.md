# 김상헌 포트폴리오 (resume-me-2026)

React + TypeScript + Vite 기반의 개인 포트폴리오 웹사이트입니다.  
경력, 개인 프로젝트, 기술 스택, 학력/자격 정보를 한 페이지로 제공합니다.

## 기술 스택
- React 18
- TypeScript
- Vite 5
- Tailwind CSS
- Framer Motion
- Vitest + Testing Library

## 시작하기
```bash
npm install
npm run dev
```

기본 개발 서버 포트는 Vite 기본값(`5173`)입니다.

## 주요 스크립트
- `npm run dev`: 개발 서버 실행
- `npm run build`: 프로덕션 빌드 생성
- `npm run preview`: 빌드 결과 로컬 미리보기
- `npm run test`: 테스트 1회 실행
- `npm run test:watch`: 테스트 watch 모드
- `npm run lint`: ESLint 검사

## 디렉터리 구조
```text
src/
  components/        # 섹션 컴포넌트(Hero, Experience, Projects 등)
  components/ui/     # 공용 UI 컴포넌트
  assets/            # 이미지 및 정적 에셋(import 대상)
  pages/             # 라우트 페이지
  test/              # 테스트 설정/샘플 테스트
public/              # 정적 파일(favicon, robots 등)
```

## 프로젝트 이미지 경로
프로젝트 카드에 쓸 이미지는 아래 경로에 추가하세요.
- `src/assets/your-image.jpg`

사용 예시:
```tsx
import projectImage from "@/assets/your-image.jpg";
```
