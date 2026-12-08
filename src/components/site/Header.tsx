import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { navGroups } from "./nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className="relative isolate mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 sm:px-5"
      >
        {/* Blur sits on its own layer so the dropdowns can blur the page behind them too. */}
        <div aria-hidden className={`absolute inset-0 -z-10 rounded-2xl transition-all duration-300 ${scrolled ? "glass shadow-soft" : "bg-background/80 backdrop-blur-md"}`} />
        <Link to="/" aria-label="CPL home" className="shrink-0 transition-transform duration-300 hover:scale-[1.02]">
          <Logo className="h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link to="/" className="nav-link rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>
            Home
          </Link>
          {navGroups.map((g) => (
            <div key={g.label} className="group relative">
              <Link
                to={g.to}
                className="nav-link flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {g.label}
                <ChevronDown className="size-3.5 opacity-60 transition-transform group-hover:rotate-180" aria-hidden />
              </Link>
              <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <ul className="rounded-xl border border-background/40 bg-background/90 p-2 shadow-lift backdrop-blur-md">
                  {g.items.map((i) => (
                    <li key={i.label}>
                      <Link
                        to={i.to}
                        {...(i.params ? { params: i.params } : {})}
                        className="block rounded-lg px-3 py-2 text-sm text-foreground/85 transition-all duration-200 hover:translate-x-1 hover:bg-secondary hover:text-primary"
                      >
                        {i.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <Link to="/graphiti-maxpak" className="nav-link rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary" }}>
            Graphiti/Maxpak
          </Link>
          <Link to="/contact" className="nav-link rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary" }}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            hash="quote"
            className="motion-button hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft sm:inline-flex"
          >
            Request a Quote
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex size-10 items-center justify-center rounded-lg border lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-8 space-y-5 pb-10" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
                <Link to="/" className="block font-display text-lg font-bold">Home</Link>
                {navGroups.map((g) => (
                  <div key={g.label}>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{g.label}</p>
                    <ul className="mt-2 space-y-1">
                      {g.items.map((i) => (
                        <li key={i.label}>
                          <Link to={i.to} {...(i.params ? { params: i.params } : {})} className="block py-1 text-base">{i.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link to="/graphiti-maxpak" className="block font-display text-lg font-bold">Graphiti/Maxpak</Link>
                <Link to="/contact" className="block font-display text-lg font-bold">Contact</Link>
                <Link to="/contact" hash="quote" className="block rounded-full bg-brand px-5 py-3 text-center font-semibold text-primary-foreground">Request a Quote</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
