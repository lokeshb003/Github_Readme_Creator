export function Header() {
  return (
    <header className="border-b border-border/50 bg-card/50 backdrop-blur-md sticky top-0 z-50 animate-fadeInUp">
      <div className="px-6 py-4 flex items-center justify-between max-w-full">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-card px-4 py-2 rounded-lg border border-border/50">
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                mtG
              </h1>
            </div>
          </div>

          <div className="hidden md:block border-l border-border h-6"></div>

          <div className="hidden md:block">
            <h2 className="text-sm font-semibold text-foreground/80">GitHub Profile README</h2>
            <p className="text-xs text-muted-foreground">Generator</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg border border-border/50 bg-card/50 hover:bg-card hover:border-primary/30 text-sm font-medium text-muted-foreground hover:text-primary transition-smooth group">
            <span className="group-hover:scale-125 inline-block transition-transform duration-300">⭐</span>
          </button>
          <button className="px-4 py-2 rounded-lg border border-border/50 bg-card/50 hover:bg-card hover:border-primary/30 text-sm font-medium text-muted-foreground hover:text-primary transition-smooth group">
            <span className="group-hover:scale-125 inline-block transition-transform duration-300">🍴</span>
          </button>
        </div>
      </div>
    </header>
  )
}
