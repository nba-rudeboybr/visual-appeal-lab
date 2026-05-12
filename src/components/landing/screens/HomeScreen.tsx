import { Flame, Check, Trophy } from "lucide-react";

export function HomeScreen() {
  return (
    <div className="h-full w-full bg-gradient-to-b from-[#1a1f3a] to-[#0a0e17] p-3 text-white text-[10px]">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-muted-foreground text-[8px] uppercase tracking-wider">Bom dia,</div>
          <div className="font-bold text-sm">Ana 👋</div>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-orange-500/20 border border-orange-500/40">
          <Flame className="w-3 h-3 text-orange-400" />
          <span className="text-[9px] font-semibold text-orange-300">7d</span>
        </div>
      </div>

      {/* daily quest card */}
      <div className="rounded-2xl p-3 mb-3 relative overflow-hidden" style={{ background: "var(--gradient-primary)" }}>
        <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-white/10 blur-xl" />
        <div className="text-[8px] uppercase tracking-wider opacity-80">Desafio do dia</div>
        <div className="font-bold text-[13px] mt-1 leading-tight">Beber 2L de água 💧</div>
        <div className="flex items-center gap-2 mt-2 text-[8px] opacity-90">
          <span>+50 XP</span>
          <span>•</span>
          <span>+20 🪙</span>
        </div>
        <button className="mt-3 w-full bg-white text-[#3b1d8c] font-bold py-1.5 rounded-lg text-[10px] flex items-center justify-center gap-1">
          <Check className="w-3 h-3" /> Concluir
        </button>
      </div>

      {/* level */}
      <div className="rounded-xl bg-white/5 p-2.5 mb-3 border border-white/10">
        <div className="flex justify-between text-[9px] mb-1.5">
          <span className="font-semibold">Nível 12</span>
          <span className="text-mint">1.240 / 2.000 XP</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full rounded-full animate-shimmer" style={{
            width: "62%",
            background: "linear-gradient(90deg, oklch(0.68 0.22 290), oklch(0.78 0.16 175))",
            backgroundSize: "200% 100%",
          }} />
        </div>
      </div>

      {/* tasks */}
      <div className="text-[9px] uppercase tracking-wider text-muted-foreground mb-2">Hoje</div>
      <div className="space-y-1.5">
        {[
          { t: "Estudar 30min", d: "+30 XP", done: true },
          { t: "Caminhar 5k passos", d: "+40 XP", done: false },
          { t: "Ler 10 páginas", d: "+25 XP", done: false },
        ].map((it) => (
          <div key={it.t} className="flex items-center gap-2 p-1.5 rounded-lg bg-white/5 border border-white/5">
            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${it.done ? "bg-mint" : "border border-white/20"}`}>
              {it.done && <Check className="w-2 h-2 text-deep" strokeWidth={4} />}
            </div>
            <span className={`flex-1 ${it.done ? "line-through opacity-50" : ""}`}>{it.t}</span>
            <span className="text-mint text-[8px] font-semibold">{it.d}</span>
          </div>
        ))}
      </div>

      {/* nav */}
      <div className="absolute bottom-4 left-3 right-3 h-11 rounded-2xl bg-black/50 backdrop-blur border border-white/10 flex items-center justify-around">
        <div className="w-7 h-7 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
          <Trophy className="w-3.5 h-3.5" />
        </div>
        <div className="w-2 h-2 rounded-full bg-white/30" />
        <div className="w-2 h-2 rounded-full bg-white/30" />
        <div className="w-2 h-2 rounded-full bg-white/30" />
      </div>
    </div>
  );
}
