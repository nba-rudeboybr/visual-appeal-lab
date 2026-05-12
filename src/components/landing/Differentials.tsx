import { motion } from "framer-motion";
import { Brain, ShieldCheck, Award } from "lucide-react";
import { SectionTag } from "./ProblemSolution";

const items = [
  {
    icon: Brain,
    title: "Sugestões por IA",
    desc: "Quests personalizadas com base no seu histórico, ritmo e categorias favoritas.",
  },
  {
    icon: ShieldCheck,
    title: "Anti-trapaça",
    desc: "Comprovação por foto, timer e geolocalização simples — competição justa.",
  },
  {
    icon: Award,
    title: "Conquistas raras",
    desc: "100 quests, 7 dias seguidos, top 1 semanal. Cada badge conta uma história.",
  },
];

export function Differentials() {
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionTag>Diferenciais</SectionTag>

        <div className="mt-8 mb-12 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            O que faz o DailyQuest <span className="text-gradient-gold">diferente</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-6"
            >
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-accent via-mint to-transparent" />
              <div className="absolute -left-2 top-2 w-4 h-4 rounded-full glass grid place-items-center">
                <div className="w-2 h-2 rounded-full bg-mint" />
              </div>
              <div className="text-5xl font-extrabold text-gradient mb-4">0{i + 1}</div>
              <div className="flex items-center gap-2 mb-2">
                <it.icon className="w-5 h-5 text-mint" />
                <h3 className="text-xl font-bold">{it.title}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
