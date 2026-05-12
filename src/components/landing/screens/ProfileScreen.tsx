import { Coins, Flame, Target, Award } from "lucide-react";

export function ProfileScreen() {
  return (
    <div className="h-full w-full bg-gradient-to-b from-[#1e1b4b] via-[#1a1f3a] to-[#0a0e17] p-3 text-white text-[10px] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative text-center mt-2">
        <div className="relative inline-block">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-mint to-accent blur-md opacity-60 animate-glow-pulse" />
          <div className="relative w-16 h-16 rounded-full border-2 border-gold mx-auto" style={{ background: "linear-gradient(135deg, oklch(0.78 0.16 175), oklch(0.68 0.22 290))" }} />
        </div>
        <div className="mt-2 font-bold text-sm">@ana_dev</div>
        <div className="text-[9px] text-muted-foreground">Nível 12 · Aventureira</div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-3 gap-1.5 mt-4">
        {[
          { i: Coins, l: "Moedas", v: "850", c: "text-gold" },
          { i: Flame, l: "Streak", v: "7d", c: "text-orange-400" },
          { i: Target, l: "Quests", v: "127", c: "text-mint" },
        ].map((s) => (
          <div key={s.l} className="rounded-lg bg-white/5 border border-white/10 p-2 text-center">
            <s.i className={`w-3.5 h-3.5 mx-auto ${s.c}`} />
            <div className={`font-bold text-xs mt-1 ${s.c}`}>{s.v}</div>
            <div className="text-[7px] text-muted-foreground uppercase tracking-wider">{s.l}</div>
          </div>
        ))}
      </div>

      {/* badges */}
      <div className="mt-4">
        <div className="text-[9px] uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
          <Award className="w-3 h-3" /> Conquistas
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { e: "🔥", c: "from-orange-500 to-red-500" },
            { e: "⭐", c: "from-yellow-500 to-amber-500" },
            { e: "🏆", c: "from-amber-400 to-orange-600" },
            { e: "💎", c: "from-cyan-400 to-blue-600" },
            { e: "🎯", c: "from-purple-500 to-pink-500" },
            { e: "⚡", c: "from-yellow-400 to-orange-500" },
            { e: "🌟", c: "from-indigo-500 to-purple-600" },
            { e: "🔒", c: "from-zinc-700 to-zinc-800 opacity-50" },
          ].map((b, i) => (
            <div key={i} className={`aspect-square rounded-lg bg-gradient-to-br ${b.c} flex items-center justify-center text-base shadow-lg`}>
              {b.e}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 left-3 right-3 rounded-xl glass p-2 text-center">
        <div className="text-[8px] text-muted-foreground uppercase tracking-wider">Próxima conquista</div>
        <div className="text-[10px] font-semibold text-mint mt-0.5">100 quests · 73%</div>
      </div>
    </div>
  );
}
