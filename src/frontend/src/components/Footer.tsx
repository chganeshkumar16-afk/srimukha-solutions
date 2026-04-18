import { Github, Linkedin, Twitter } from "lucide-react";

const SOCIALS = [
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer
      id="contact"
      data-ocid="main_footer"
      className="bg-card border-t border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md glass-accent flex items-center justify-center">
                <span className="text-accent font-display font-bold text-sm">
                  S
                </span>
              </div>
              <span className="font-display font-bold text-lg">
                Srimukha<span className="text-accent"> Solutions</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Crafting Digital Excellence — premium web design and full-stack
              development for ambitious brands worldwide.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Navigate
            </h3>
            <ul className="space-y-2">
              {["portfolio", "process", "contact"].map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    data-ocid={`footer.${id}_link`}
                    onClick={() => {
                      document
                        .getElementById(id)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth capitalize"
                  >
                    {id === "contact"
                      ? "Contact"
                      : id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-ocid={`footer.${label
                    .toLowerCase()
                    .replace(/\s+\/.+/, "")
                    .replace(/\s+/g, "_")}_link`}
                  className="w-9 h-9 rounded-lg glass-muted flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-smooth border border-transparent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {year} Srimukha Solutions. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
