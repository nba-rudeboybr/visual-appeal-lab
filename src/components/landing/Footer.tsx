export function Footer() {
  return (
    <footer className="py-16 border-t border-border relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl grid place-items-center" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                <path d="M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9L12 2Z" />
              </svg>
            </div>
            <div>
              <div className="font-extrabold text-lg leading-none">DailyQuest</div>
              <div className="text-xs text-muted-foreground mt-1">Vire rotina, vire jogo.</div>
            </div>
          </div>

          <div className="text-sm text-muted-foreground md:text-right">
            <div className="font-semibold text-foreground">Programação Mobile · UNASP</div>
            <div className="mt-1">Centro Universitário Adventista de São Paulo</div>
            <div className="mt-1 font-mono text-xs">Semana da Computação · 2026</div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
          <div>© DailyQuest · Projeto acadêmico</div>
          <div className="font-mono">Kotlin · Jetpack · Firebase · IA</div>
        </div>
      </div>
    </footer>
  );
}
