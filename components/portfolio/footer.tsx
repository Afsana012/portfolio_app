import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 font-mono text-xs text-muted-foreground sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} ·{" "}
          {PORTFOLIO_PROFILE.role}
        </p>
        <p>
          Press{" "}
          <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[11px] text-foreground">
            d
          </kbd>{" "}
          to toggle theme
        </p>
      </div>
    </footer>
  )
}
