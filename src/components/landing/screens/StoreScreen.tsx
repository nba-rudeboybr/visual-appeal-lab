import { Coins, Sparkles } from "lucide-react";

export function StoreScreen() {
  return (
    <div className="h-full w-full bg-gradient-to-b from-[#111827] to-[#050810] p-3 text-white text-[10px]">
      <div className="flex items-center justify-between mb-3">
        <div className="font-bold text-sm">Loja 🛍️</div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gold/20 border border-gold/40">
          <Coins className="w-3 h-3 text-gold" />
          <span className="text-[9px] font-bold text-gold">850</span>
        </div>
      </div>

      {/* featured */}
      <div className="rounded-2xl p-3 mb-3 relative overflow-hidden border border-accent/40" style={{ background: "linear-gradient(135deg, oklch(0.4 0.18 290 / 0.5), oklch(0.3 0.16 175 / 0.4))" }}>
        <Sparkles className="absolute right-2 top-2 w-3 h-3 text-gold animate-glow-pulse" />
        <div className="text-[8px] uppercase tracking-wider text-mint">Destaque</div>
        <div className="font-bold text-[13px] mt-0.5">Tema Aurora 🌌</div>
        <div className="text-[8px] text-muted-foreground mt-0.5">Cores cósmicas para sua interface</div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <Coins className="w-3 h-3 text-gold" />
            <span className="font-bold text-gold text-[11px]">120</span>
          </div>
          <button className="bg-mint text-deep font-bold px-3 py-1 rounded-lg text-[9px]">Comprar</button>
        </div>
      </div>

      <div className="text-[9px] uppercase tracking-wider text-muted-foreground mb-2">Cosméticos</div>
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { n: "Avatar Lendário", e: "👑", p: 300, c: "from-amber-500/30 to-orange-600/30" },
          { n: "Efeito Vitória", e: "🎆", p: 80, c: "from-purple-500/30 to-pink-500/30" },
          { n: "Badge Dragão", e: "🐉", p: 250, c: "from-emerald-500/30 to-teal-600/30" },
          { n: "Tema Neon", e: "💜", p: 150, c: "from-fuchsia-500/30 to-purple-600/30" },
        ].map((it) => (
          <div key={it.n} className={`rounded-xl p-2 bg-gradient-to-br ${it.c} border border-white/10`}>
            <div className="aspect-square rounded-lg bg-black/30 flex items-center justify-center text-2xl mb-1">
              {it.e}
            </div>
            <div className="text-[9px] font-semibold leading-tight">{it.n}</div>
            <div className="flex items-center gap-0.5 mt-1">
              <Coins className="w-2.5 h-2.5 text-gold" />
              <span className="text-[9px] font-bold text-gold">{it.p}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
