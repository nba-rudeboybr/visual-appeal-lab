import { motion } from "framer-motion";
import { Target, Trophy, Coins, Flame, Users } from "lucide-react";
import { SectionTag } from "./ProblemSolution";

const features = [
  {
    icon: Target,
    title: "Desafios diários",
    desc: "Aceite, complete ou cancele. Cada quest com título, dificuldade, XP, moedas e prazo.",
    color: "from-accent to-purple-600",
    glow: "bg-accent/30",
  },
  {
    icon: Trophy,
    title: "Ranking competitivo",
    desc: "XP, streak, moedas e quests feitas — semanal, mensal e global entre amigos.",
    color: "from-yellow-500 to-orange-600",
    glow: "bg-yellow-500/30",
  },
  {
    icon: Coins,
    title: "Moedas & loja",
    desc: "Desbloqueie temas, avatares lendários, badges e efeitos visuais exclusivos.",
    color: "from-amber-400 to-yellow-600",
    glow: "bg-amber-400/30",
  },
  {
    icon: Flame,
    title: "Streak & conquistas",
    desc: "Bronze, prata e ouro por sequências de dias. Badges como '100 quests' e 'Top 1 semanal'.",
    color: "from-orange-500 to-red-600",
    glow: "bg-orange-500/30",
  },
  {
    icon: Users,
    title: "Amigos & IA",
    desc: "Adicione amigos, veja progresso, envie quests. Sugestões automáticas pela IA.",
    color: "from-mint to-emerald-600",
    glow: "bg-mint/30",
  },
];

export function Features() {
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionTag>Funcionalidades</SectionTag>

        <div className="mt-8 mb-12 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Tudo que você precisa para <span className="text-gradient">virar o jogo</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-3xl p-7 overflow-hidden cursor-default"
            >
              <div className={`absolute -top-16 -right-16 w-40 h-40 rounded-full ${f.glow} blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} grid place-items-center shadow-lg mb-5`}>
                <f.icon className="w-7 h-7 text-white" strokeWidth={2.2} />
              </div>

              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>

              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}

          {/* Highlight card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative rounded-3xl p-7 overflow-hidden border border-accent/40"
            style={{ background: "var(--gradient-primary)" }}
          >
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.25em] font-mono mb-3 text-white/80">100% gamificado</div>
              <div className="text-5xl font-extrabold leading-none">+50</div>
              <div className="text-lg font-semibold mt-1 text-white/90">tipos de quest</div>
              <p className="text-sm text-white/80 mt-3 leading-relaxed">
                De saúde a estudos, do trabalho à criatividade. Tudo vira XP.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
