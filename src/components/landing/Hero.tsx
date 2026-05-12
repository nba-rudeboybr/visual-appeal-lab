import { motion } from "framer-motion";
import { Sparkles, Flame, Zap } from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";
import { HomeScreen } from "./screens/HomeScreen";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid -z-10" />
      <div className="absolute top-1/4 -left-20 w-[420px] h-[420px] rounded-full bg-accent/30 blur-[120px] animate-glow-pulse -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-mint/20 blur-[140px] -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-mint animate-glow-pulse" />
            <span className="text-mint">PROJETO ACADÊMICO</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">UNASP · Programação Mobile</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-tight"
          >
            Transforme sua{" "}
            <span className="text-gradient">rotina</span>
            <br />
            em uma <span className="relative inline-block">
              <span className="text-gradient-gold">quest diária</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none">
                <path d="M2 5 Q 100 -2 198 5" stroke="oklch(0.83 0.17 85)" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
          >
            Um desafio por dia, XP, moedas, streaks e ranking entre amigos.
            O DailyQuest transforma hábitos em jogo — e o seu progresso em conquista.
          </motion.p>

          {/* stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-6"
          >
            {[
              { icon: Zap, label: "XP & Níveis", color: "text-accent" },
              { icon: Flame, label: "Streaks diários", color: "text-orange-400" },
              { icon: Sparkles, label: "IA + Ranking", color: "text-mint" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className={`w-9 h-9 rounded-xl glass grid place-items-center ${s.color}`}>
                  <s.icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right - phone with floating badges */}
        <div className="relative flex justify-center lg:justify-end">
          {/* floating badges */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -left-4 top-20 z-20 glass rounded-2xl px-4 py-3 flex items-center gap-2 animate-float"
          >
            <Flame className="w-5 h-5 text-orange-400" />
            <div>
              <div className="text-[10px] text-muted-foreground uppercase">Streak</div>
              <div className="font-bold">7 dias 🔥</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -right-2 top-1/3 z-20 glass rounded-2xl px-4 py-3 animate-float"
            style={{ animationDelay: "1.5s" }}
          >
            <div className="text-[10px] text-muted-foreground uppercase">Quest concluída</div>
            <div className="font-bold text-mint">+120 XP</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -right-6 bottom-16 z-20 glass rounded-2xl px-4 py-3 flex items-center gap-2 animate-float"
            style={{ animationDelay: "0.7s" }}
          >
            <div className="w-8 h-8 rounded-full grid place-items-center text-lg" style={{ background: "var(--gradient-gold)" }}>🏆</div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase">Nível</div>
              <div className="font-bold">12</div>
            </div>
          </motion.div>

          <PhoneFrame>
            <HomeScreen />
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
