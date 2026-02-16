import { motion } from "framer-motion";

const education = [
  {
    period: "2022.03 — 2025.08",
    degree: "컴퓨터공학 (4년제)",
    school: "국가평생교육진흥원 학점은행대학교",
    detail: "졸업",
  },
  {
    period: "2012.03 — 2012.08",
    degree: "컴퓨터정보 (2·3년제)",
    school: "한국폴리텍2대학(인천캠퍼스)",
    detail: "중퇴",
  },
  {
    period: "2008.03 — 2011.02",
    degree: "이과계열",
    school: "청명고등학교",
    detail: "졸업",
  },
];

const certifications = [
  "네트워크관리사 2급 (2024.12)",
  "컴퓨터활용능력 1급 (2018.06)",
  "1종보통운전면허 (2016.06)",
  "전산응용건축제도기능사 (2018.12)",
  "실내건축기능사 (2018.09)",
];

const trainings = [
  "Wecode 41기 Front-end 과정 수료 (2022.12 — 2023.03)",
  "이젠 컴퓨터 아카데미 UI/UX 국비과정 수료 (2019.12 — 2020.04)",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const EducationSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">Education</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold">학력 & 자격</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <h3 className="text-sm font-sans font-semibold tracking-wider text-primary/80 uppercase mb-6">
              학력
            </h3>
            <div className="space-y-8">
              {education.map((edu, i) => (
                <div key={i} className="pl-6 border-l border-border">
                  <p className="text-xs text-muted-foreground tracking-wider mb-2">{edu.period}</p>
                  <h4 className="font-serif font-bold text-lg mb-1">{edu.degree}</h4>
                  <p className="text-primary/80 text-sm mb-2">{edu.school}</p>
                  <p className="text-muted-foreground text-sm">{edu.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Training */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
            <h3 className="text-sm font-sans font-semibold tracking-wider text-primary/80 uppercase mb-6">
              자격증
            </h3>
            <ul className="space-y-3">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-sans font-semibold tracking-wider text-primary/80 uppercase mt-10 mb-6">
              교육 이수
            </h3>
            <ul className="space-y-3">
              {trainings.map((training, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {training}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
