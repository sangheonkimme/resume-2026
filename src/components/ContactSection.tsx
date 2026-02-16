import { motion } from "framer-motion";
import { Mail, MapPin, Phone, FileText } from "lucide-react";

const contactItems = [
  { icon: Mail, label: "이메일", value: "sangheon1646@gmail.com" },
  { icon: Phone, label: "휴대폰", value: "010-8068-1294" },
  { icon: MapPin, label: "위치", value: "경기 성남시 수정구" },
  {
    icon: FileText,
    label: "포트폴리오",
    value: "portfolio-2025-sangheon.vercel.app",
    href: "https://portfolio-2025-sangheon.vercel.app/",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const ContactSection = () => {
  return (
    <section className="py-24 px-6 bg-card/50">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            연락처
          </h2>
          <p className="text-muted-foreground text-sm">
            새로운 기회와 협업 제안에 열려 있습니다.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
          {contactItems.map((item, i) => (
            <motion.div
              key={i}
              {...fadeUp}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300 group"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50">
                  <item.icon className="w-4 h-4 text-primary" />
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground">{item.value}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-24 text-xs text-muted-foreground/50"
        >
          © 2026 김상헌. All rights reserved.
        </motion.p>
      </div>
    </section>
  );
};

export default ContactSection;
