import { motion } from "framer-motion";
import { GraduationCap, Dumbbell, Briefcase, Heart } from "lucide-react";
import { SectionTag } from "./ProblemSolution";

const personas = [
  { icon: GraduationCap, label: "Estudantes" },
  { icon: Dumbbell, label: "Quem treina" },
  { icon: Briefcase, label: "Times de trabalho" },
  { icon: Heart, label: "Grupos de hábitos" },
];

export function Audience() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 -z-10" />

      <div className="container mx-auto px-6">
        <SectionTag>Para quem</SectionTag>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 mt-10 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Para quem quer
              <br />
              <span className="text-gradient">organizar hábitos</span>
              <br />
              com amigos.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Jovens e adultos que gostam de gamificação leve, social e que
              transforma o esforço diário em algo divertido de compartilhar.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {personas.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 text-center group"
              >
                <div className="w-14 h-14 rounded-2xl mx-auto mb-3 grid place-items-center group-hover:scale-110 transition-transform" style={{ background: "var(--gradient-primary)" }}>
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <div className="font-semibold">{p.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
