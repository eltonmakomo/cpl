import { Link } from "@tanstack/react-router";
import { categories, contact } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="cmyk-bar h-1.5 w-full" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo invert className="h-14" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-foreground/70">
            High aesthetic laminated flexible packaging, made in Harare for over 60 years.
          </p>
          <div className="mt-6 space-y-1 text-sm text-ink-foreground/80">
            <p className="font-semibold text-ink-foreground">Contact Numbers:</p>
            {contact.phones.map((p) => (
              <p key={p}>Tel: {p}</p>
            ))}
            <p>
              <a className="footer-link inline-block hover:text-accent" href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Products</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/75">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to="/products/$slug" params={{ slug: c.slug }} className="footer-link inline-block hover:text-ink-foreground">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Information</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/75">
            <li><Link to="/about" className="footer-link inline-block hover:text-ink-foreground">About Us</Link></li>
            <li><Link to="/about/history" className="footer-link inline-block hover:text-ink-foreground">Our History</Link></li>
            <li><Link to="/about/corporate-profile" className="footer-link inline-block hover:text-ink-foreground">Corporate Profile</Link></li>
            <li><Link to="/about/business-units" className="footer-link inline-block hover:text-ink-foreground">Business Units</Link></li>
            <li><Link to="/achievements" className="footer-link inline-block hover:text-ink-foreground">Achievements</Link></li>
            <li><Link to="/quality-assurance" className="footer-link inline-block hover:text-ink-foreground">Quality Assurance</Link></li>
            <li><Link to="/infrastructure" className="footer-link inline-block hover:text-ink-foreground">Infrastructure</Link></li>
            <li><Link to="/sustainability" className="footer-link inline-block hover:text-ink-foreground">Sustainability</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Media</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/75">
            <li><Link to="/blog" className="footer-link inline-block hover:text-ink-foreground">Blog</Link></li>
            <li><Link to="/news" className="footer-link inline-block hover:text-ink-foreground">News</Link></li>
            <li><Link to="/gallery/photos" className="footer-link inline-block hover:text-ink-foreground">Photo Gallery</Link></li>
            <li><Link to="/gallery/videos" className="footer-link inline-block hover:text-ink-foreground">Video Gallery</Link></li>
          </ul>
          <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-accent">Connect</h3>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-foreground/75">
            {contact.social.map((s) => (
              <li key={s.name}><a href={s.href} target="_blank" rel="noreferrer" className="footer-link inline-block hover:text-ink-foreground">{s.name}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-ink-foreground/55 sm:flex-row sm:justify-between">
          <p>Copyright © {new Date().getFullYear()}, CPL Packaging.</p>
          <p>Vortigen Investments (PVT) Limited trading as CPL</p>
        </div>
      </div>
    </footer>
  );
}
