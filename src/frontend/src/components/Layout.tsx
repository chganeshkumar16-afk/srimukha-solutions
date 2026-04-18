import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useRouterState } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Shield, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { loginStatus, login, clear } = useInternetIdentity();
  const routerState = useRouterState();
  const isLoggedIn = loginStatus === "success";
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const prevPathRef = useRef(currentPath);

  useEffect(() => {
    if (prevPathRef.current !== currentPath) {
      prevPathRef.current = currentPath;
      setMobileOpen(false);
    }
  });

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (currentPath !== "/") {
      window.location.href = `/#${id}`;
    }
    setMobileOpen(false);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Sticky glassmorphic header */}
      <header
        data-ocid="header"
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-smooth",
          scrolled
            ? "glass shadow-glass-dark border-b border-foreground/5"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[72px]">
            {/* Logo */}
            <Link
              to="/"
              data-ocid="header.logo_link"
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded-md glass-accent flex items-center justify-center border-glow animate-pulse-glow">
                <span className="text-accent font-display font-bold text-sm leading-none">
                  S
                </span>
              </div>
              <span className="font-display font-bold text-base md:text-lg tracking-tight text-foreground group-hover:text-accent transition-smooth">
                Srimukha
                <span className="text-accent"> Solutions</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              data-ocid="header.desktop_nav"
              className="hidden md:flex items-center gap-1"
            >
              <button
                type="button"
                data-ocid="header.portfolio_link"
                onClick={() => scrollToSection("portfolio")}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted/30"
              >
                Portfolio
              </button>
              <Link to="/services" data-ocid="header.services_link">
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted/30"
                >
                  Services
                </button>
              </Link>
              <button
                type="button"
                data-ocid="header.process_link"
                onClick={() => scrollToSection("process")}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted/30"
              >
                Process
              </button>
              <button
                type="button"
                data-ocid="header.contact_link"
                onClick={() => scrollToSection("contact")}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted/30"
              >
                Contact
              </button>
              {isLoggedIn && (
                <Link to="/admin">
                  <button
                    type="button"
                    data-ocid="header.admin_link"
                    className="px-4 py-2 text-sm font-medium text-accent transition-smooth rounded-md hover:bg-accent/10 flex items-center gap-1.5"
                  >
                    <Shield size={14} />
                    Admin
                  </button>
                </Link>
              )}
              <div className="ml-2 pl-2 border-l border-border">
                {isLoggedIn ? (
                  <Button
                    data-ocid="header.logout_button"
                    variant="ghost"
                    size="sm"
                    onClick={clear}
                    className="gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <LogOut size={14} />
                    Sign out
                  </Button>
                ) : (
                  <Button
                    data-ocid="header.login_button"
                    variant="outline"
                    size="sm"
                    onClick={login}
                    className="gap-2 border-accent/30 text-accent hover:bg-accent/10 hover:text-accent hover:border-accent/60"
                  >
                    <LogIn size={14} />
                    Sign in
                  </Button>
                )}
              </div>
            </nav>

            {/* Mobile hamburger */}
            <button
              type="button"
              data-ocid="header.mobile_menu_toggle"
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            data-ocid="header.mobile_menu"
            className="md:hidden glass border-t border-foreground/5 shadow-glass-dark"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => scrollToSection("portfolio")}
                className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-md transition-smooth"
              >
                Portfolio
              </button>
              <Link
                to="/services"
                data-ocid="header.mobile_services_link"
                className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-md transition-smooth block"
                onClick={() => setMobileOpen(false)}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection("process")}
                className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-md transition-smooth"
              >
                Process
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-md transition-smooth"
              >
                Contact
              </button>
              {isLoggedIn && (
                <Link to="/admin">
                  <button
                    type="button"
                    className="w-full text-left px-4 py-3 text-sm font-medium text-accent hover:bg-accent/10 rounded-md transition-smooth flex items-center gap-2"
                  >
                    <Shield size={14} />
                    Admin Panel
                  </button>
                </Link>
              )}
              <div className="pt-2 border-t border-border mt-2">
                {isLoggedIn ? (
                  <button
                    type="button"
                    onClick={clear}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-md transition-smooth flex items-center gap-2"
                  >
                    <LogOut size={14} />
                    Sign out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={login}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-accent hover:bg-accent/10 rounded-md transition-smooth flex items-center gap-2"
                  >
                    <LogIn size={14} />
                    Sign in with Internet Identity
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16 md:pt-[72px]">{children}</main>
    </div>
  );
}
