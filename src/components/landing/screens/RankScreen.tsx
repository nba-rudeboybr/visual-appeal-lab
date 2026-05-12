import { Crown, Trophy, Medal } from "lucide-react";

export function RankScreen() {
  return (
    <div className="h-full w-full bg-gradient-to-b from-[#0c1222] to-[#050810] p-3 text-white text-[10px]">
      <div className="text-center mb-3">
        <div className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">Ranking</div>
        <div className="font-bold text-sm text-gold">Semanal 🏆</div>
      </div>

      {/* podium */}
      <div className="flex items-end justify-center gap-2 mb-4 mt-2">
        {/* 2nd */}
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-full border-2 border-zinc-300 mb-1" style={{ background: "linear-gradient(135deg,#a78bfa,#7c3aed)" }} />
          <div className="text-[8px] font-semibold">Bruno</div>
          <div className="text-[7px] text-muted-foreground">2.1k</div>
          <div className="w-12 h-10 rounded-t-lg bg-gradient-to-t from-zinc-700 to-zinc-500 flex items-center justify-center text-[10px] font-bold mt-1">2</div>
        </div>
        {/* 1st */}
        <div className="flex flex-col items-center">
          <Crown className="w-4 h-4 text-gold mb-0.5" fill="currentColor" />
          <div className="w-11 h-11 rounded-full border-2 border-gold mb-1" style={{ background: "linear-gradient(135deg,#fb7185,#f43f5e)" }} />
          <div className="text-[9px] font-bold">Ana</div>
          <div className="text-[7px] text-gold">2.4k XP</div>
          <div className="w-12 h-14 rounded-t-lg flex items-center justify-center text-xs font-bold mt-1" style={{ background: "var(--gradient-gold)" }}>1</div>
        </div>
        {/* 3rd */}
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-full border-2 border-mint mb-1" style={{ background: "linear-gradient(135deg,#34d399,#0d9488)" }} />
          <div className="text-[8px] font-semibold text-mint">Você</div>
          <div className="text-[7px] text-muted-foreground">1.9k</div>
          <div className="w-12 h-7 rounded-t-lg bg-gradient-to-t from-orange-700 to-orange-500 flex items-center justify-center text-[10px] font-bold mt-1">3</div>
        </div>
      </div>

      {/* list */}
      <div className="space-y-1.5">
        {[
          { p: 4, n: "Lucas", xp: "1.7k", c: "from-blue-500 to-cyan-500" },
          { p: 5, n: "Maria", xp: "1.5k", c: "from-pink-500 to-rose-500" },
          { p: 6, n: "Pedro", xp: "1.3k", c: "from-amber-500 to-orange-500" },
          { p: 7, n: "Júlia", xp: "1.1k", c: "from-purple-500 to-fuchsia-500" },
        ].map((u) => (
          <div key={u.p} className="flex items-center gap-2 p-1.5 rounded-lg bg-white/5">
            <div className="w-5 text-center text-[9px] text-muted-foreground font-mono">#{u.p}</div>
            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${u.c}`} />
            <div className="flex-1 text-[10px]">{u.n}</div>
            <div className="text-[9px] text-mint font-semibold">{u.xp} XP</div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-3 right-3 flex items-center gap-1 px-2 py-2 rounded-xl bg-mint/10 border border-mint/30">
        <Medal className="w-3.5 h-3.5 text-mint" />
        <span className="text-[9px] text-mint">+200 XP esta semana</span>
      </div>
    </div>
  );
}
