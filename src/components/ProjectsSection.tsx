import { motion } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.jpeg";
import project3 from "@/assets/project-3.jpeg";

const projects = [
  {
    image: project1,
    title: "WorkLife Dashboard",
    description:
      "개인 생산성/재무 관리 Full-stack 플랫폼. Next.js + Express 분리 아키텍처, Prisma 스키마 설계, JWT + HttpOnly Cookie 인증, TanStack Query 캐싱 전략을 적용했습니다.",
    tags: [
      "Next.js 16",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "TanStack Query",
      "Docker",
    ],
    github: "https://github.com/sangheonkimme/worklife-dashboard",
    demo: "https://www.worklife-dashboard.com/",
  },
  {
    image: project2,
    title: "Nutube - YouTube Clone",
    description:
      "동영상 스트리밍 MVP 프로젝트. Firebase Auth/Firestore/Storage를 연동하고 업로드·재생·탐색 흐름을 중심으로 상태관리 전략을 검증했습니다.",
    tags: ["Next.js 13", "TypeScript", "Firebase", "Recoil", "Tailwind CSS"],
    github: "https://github.com/sangheonkimme/nutube-with-firebase",
    demo: "https://nutube-video.web.app/",
  },
  {
    image: project3,
    title: "Portfolio Website",
    description:
      "경력과 개인 프로젝트를 정리하는 포트폴리오 사이트. 운영 중인 결과물을 기준으로 콘텐츠와 UI를 지속적으로 개선하고 있습니다.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    demo: "https://portfolio-2025-sangheon.vercel.app/",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const ProjectsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalProjects = projects.length;

  const moveSlide = (direction: "left" | "right") => {
    setActiveIndex((prev) => {
      if (direction === "left")
        return prev === 0 ? totalProjects - 1 : prev - 1;
      return prev === totalProjects - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">
              Projects
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              개인 프로젝트
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => moveSlide("left")}
              className="p-2 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="이전 프로젝트"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => moveSlide("right")}
              className="p-2 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="다음 프로젝트"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden"
        >
          <motion.div
            animate={{ x: `-${activeIndex * 100}%` }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="flex"
          >
            {projects.map((project, i) => (
              <div key={i} className="w-full flex-shrink-0 px-1">
                <article className="group max-w-3xl mx-auto">
                  <div className="relative overflow-hidden rounded-lg mb-5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />

                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:text-primary transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:text-primary transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {projects.map((project, i) => (
              <button
                key={project.title}
                onClick={() => setActiveIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === activeIndex ? "w-8 bg-primary" : "w-2.5 bg-muted"
                }`}
                aria-label={`${i + 1}번 프로젝트 보기`}
              />
            ))}
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground tracking-wider">
            {activeIndex + 1} / {totalProjects}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
