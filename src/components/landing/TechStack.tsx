import { motion } from "framer-motion";
import { SectionTag } from "./ProblemSolution";

const stack = [
  { name: "Kotlin", desc: "Linguagem principal", accent: true },
  { name: "Jetpack Compose", desc: "UI declarativa Android" },
  { name: "Firebase", desc: "Auth · Firestore · FCM", accent: true },
  { name: "API de IA", desc: "Sugestões inteligentes" },
  { name: "CameraX", desc: "Comprovação por foto" },
  { name: "Location", desc: "Quests com geo" },
];

export function TechStack() {
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionTag>Tecnologias</SectionTag>

        <div className="mt-8 mb-12 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Construído com <span className="text-gradient">stack moderna</span>.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stack.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative rounded-2xl p-5 border transition-all hover:-translate-y-1 ${
                s.accent
                  ? "bg-mint/5 border-mint/30"
                  : "glass"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className={`font-mono text-xs uppercase tracking-wider mb-1 ${s.accent ? "text-mint" : "text-accent"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-lg font-bold">{s.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">{s.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
