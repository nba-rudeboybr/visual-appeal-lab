import { motion } from "framer-motion";
import { AlertTriangle, Sparkles, ArrowRight } from "lucide-react";

export function ProblemSolution() {
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionTag>O contexto</SectionTag>

        <div className="grid md:grid-cols-2 gap-6 mt-12 relative">
          {/* Problem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-danger/20 blur-3xl" />
            <div className="w-12 h-12 rounded-2xl bg-danger/15 border border-danger/30 grid place-items-center mb-5">
              <AlertTriangle className="w-6 h-6 text-danger" />
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-danger mb-2">Problema</div>
            <h3 className="text-2xl font-bold mb-3">Hábitos sozinhos não se sustentam.</h3>
            <p className="text-muted-foreground leading-relaxed">
              Falta motivação, falta feedback, falta senso de progresso. Os apps genéricos
              de tarefas não criam <strong className="text-foreground">competição saudável</strong> nem
              <strong className="text-foreground"> recompensas</strong> que prendam a atenção do usuário.
            </p>
          </motion.div>

          {/* Arrow */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass items-center justify-center">
            <ArrowRight className="w-5 h-5 text-mint" />
          </div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8 relative overflow-hidden border border-mint/30"
            style={{ background: "linear-gradient(135deg, oklch(0.4 0.18 290 / 0.25), oklch(0.3 0.16 175 / 0.2))" }}
          >
            <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-mint/30 blur-3xl" />
            <div className="w-12 h-12 rounded-2xl bg-mint/15 border border-mint/30 grid place-items-center mb-5">
              <Sparkles className="w-6 h-6 text-mint" />
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-mint mb-2">Solução</div>
            <h3 className="text-2xl font-bold mb-3">O dia vira missão. A missão vira jogo.</h3>
            <p className="text-muted-foreground leading-relaxed">
              O <strong className="text-foreground">DailyQuest</strong> transforma o cotidiano em quests com
              prazo, XP e moedas. Ranking entre amigos, streaks, loja de cosméticos e
              sugestões por <strong className="text-foreground">IA</strong> personalizam o ritmo de cada um.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3"
    >
      <div className="h-px w-10 bg-gradient-to-r from-transparent to-accent" />
      <span className="text-xs uppercase tracking-[0.3em] font-mono text-accent">{children}</span>
      <div className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
    </motion.div>
  );
}
