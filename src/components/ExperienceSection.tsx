import { motion } from "framer-motion";

const experiences = [
  {
    period: "2024.08 — 현재 · 1년 7개월",
    title: "프론트엔드 개발자",
    company: "㈜하고하우스(HAGOHAUS) · 패션플러스 개발팀",
    description:
      "400만 유저 플랫폼 ERP 유지보수와 고도화를 담당하며 구조 개선 중심으로 개발했습니다.",
    highlights: [
      "연간 669건 코드 반영(BE 220 / FE 449), 월 평균 10건+ 실서비스 배포",
      "Node.js 12 -> 20 전면 업그레이드, 10개+ 도메인 무중단 이관",
      "ISMS 대응을 위한 인증/인가 재설계(LocalStorage -> HttpOnly Cookie) 및 알림톡 2FA 도입",
      "2,000+ 라인 컴포넌트 리팩토링, MobX -> Zustand 전환, Cypress E2E 작성",
    ],
    tags: ["React", "Node.js", "MSSQL", "IIS", "Zustand", "Cypress", "ISMS"],
  },
  {
    period: "2023.05 — 2024.07 · 1년 3개월",
    title: "프론트엔드 개발자",
    company: "티엔에이치㈜ · 개발팀",
    description:
      "한의원 앱 관리자 시스템 구축 및 EMR 유지보수를 수행했습니다.",
    highlights: [
      "활성 유저 3.5만 서비스용 관리자 시스템 30+ 페이지 설계/구현",
      "앱 연동 백오피스 기능 95% 기여, Infinite Scroll/Drag & Drop/다중 이미지 업로드 구현",
      "GitHub Actions 기반 AWS S3 자동 배포, Webpack/tsconfig 초기 설계",
    ],
    tags: ["Next.js 14", "TypeScript", "Webpack", "AWS S3", "GitHub Actions"],
  },
  {
    period: "2023.02 — 2023.02 · 1개월",
    title: "프론트엔드 인턴",
    company: "엔코위더스 · 개발1팀",
    description:
      "WebSocket 기반 실시간 알림 도메인을 설계/구현했습니다.",
    highlights: [
      "커스텀 Hook 기반 WebSocket 연결/재연결 제어 로직 설계",
      "Redux Toolkit으로 읽지 않은 알림 상태 전역 관리",
      "React Query와 역할 분리로 서버 상태/UI 상태 분리",
    ],
    tags: ["WebSocket", "Redux Toolkit", "React Query", "DDD"],
  },
  {
    period: "2021.04 — 2022.11 · 1년 8개월",
    title: "웹 퍼블리셔",
    company: "㈜디케이테크인 · FT개발1팀",
    description:
      "카카오/멜론 서비스 운영 및 프로모션 퍼블리싱을 담당했습니다.",
    highlights: [
      "Melon Music Award 2022 모바일 메인 포함 다수 퍼블리싱 작업",
      "Kakao i LaaS(Vue) UI 작업 및 재사용 가능한 컴포넌트 구축",
      "모바일/웹뷰 크로스브라우징 대응, 반응형/접근성 이슈 처리",
    ],
    tags: ["HTML", "SCSS", "JavaScript", "Vue"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const ExperienceSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">Experience</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold">경력사항</h2>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative pl-8 border-l border-border hover:border-primary/50 transition-colors duration-500"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-2 h-2 -translate-x-[4.5px] rounded-full bg-muted group-hover:bg-primary transition-colors duration-500" />

              <p className="text-xs text-muted-foreground tracking-wider mb-2">{exp.period}</p>
              <h3 className="text-lg font-serif font-bold mb-1">{exp.title}</h3>
              <p className="text-primary/80 text-sm mb-3">{exp.company}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">{exp.description}</p>
              <ul className="space-y-1.5 mb-4">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground/90 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/80 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
