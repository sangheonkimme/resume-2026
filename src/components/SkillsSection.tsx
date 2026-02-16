import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript / JavaScript", level: 92 },
      { name: "Zustand / Redux", level: 88 },
      { name: "React Query", level: 90 },
      { name: "SCSS / Styled-Components", level: 86 },
    ],
  },
  {
    title: "Backend & Infra",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "MSSQL", level: 82 },
      { name: "IIS / On-premise", level: 78 },
      { name: "Auth (HttpOnly, 2FA)", level: 85 },
    ],
  },
  {
    title: "Quality & Delivery",
    skills: [
      { name: "Cypress E2E", level: 80 },
      { name: "Git / GitHub Actions", level: 85 },
      { name: "Webpack / tsconfig", level: 80 },
      { name: "ERP Process Modeling", level: 90 },
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const SkillsSection = () => {
  return (
    <section className="py-24 px-6 bg-card/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold">
            기술 스택
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={ci}
              {...fadeUp}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
            >
              <h3 className="text-sm font-sans font-semibold tracking-wider text-primary/80 uppercase mb-6">
                {cat.title}
              </h3>
              <div className="space-y-5">
                {cat.skills.map((skill, si) => (
                  <div key={si}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-foreground">{skill.name}</span>
                      <span className="text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: 0.2 + si * 0.1,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
