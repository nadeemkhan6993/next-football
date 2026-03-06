export default function Footer() {
  return (
    <footer className="bg-background-secondary border-t border-border-color mt-12 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-sm font-bold text-background">
                ⚽
              </div>
              <span className="text-base font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                NextFootball
              </span>
            </div>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              Your go-to platform for live football scores, statistics, and match coverage worldwide.
            </p>
          </div>

          {/* Leagues */}
          <div>
            <h4 className="text-sm font-semibold mb-3 text-foreground">Leagues</h4>
            <ul className="space-y-1.5 text-xs text-foreground-secondary">
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Premier League</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">La Liga</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Serie A</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Bundesliga</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Ligue 1</li>
            </ul>
          </div>

          {/* Competitions */}
          <div>
            <h4 className="text-sm font-semibold mb-3 text-foreground">Competitions</h4>
            <ul className="space-y-1.5 text-xs text-foreground-secondary">
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Champions League</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Europa League</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">World Cup</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Euro Championship</li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm font-semibold mb-3 text-foreground">About</h4>
            <ul className="space-y-1.5 text-xs text-foreground-secondary">
              <li className="hover:text-accent-primary transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Contact</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-accent-primary transition-colors cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-color mt-8 pt-4 text-center">
          <p className="text-xs text-foreground-secondary">
            © 2026 NextFootball. All rights reserved. Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
