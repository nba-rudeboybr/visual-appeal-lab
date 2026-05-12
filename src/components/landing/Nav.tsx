export function Nav() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl">
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg grid place-items-center" style={{ background: "var(--gradient-primary)" }}>
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="white">
              <path d="M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9L12 2Z" />
            </svg>
          </div>
          <span className="font-extrabold text-sm tracking-tight">DailyQuest</span>
        </a>

        <div className="hidden sm:flex items-center gap-6 text-sm">
          <a href="#mockups" className="text-muted-foreground hover:text-foreground transition-colors">Telas</a>
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
          <a href="#stack" className="text-muted-foreground hover:text-foreground transition-colors">Stack</a>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-mono text-mint">
          <span className="w-1.5 h-1.5 rounded-full bg-mint animate-glow-pulse" />
          UNASP
        </div>
      </div>
    </nav>
  );
}
