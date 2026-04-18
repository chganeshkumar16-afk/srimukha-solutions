import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { LogIn, Shield } from "lucide-react";
import { useState } from "react";
import { LeadsViewer } from "../components/admin/LeadsViewer";
import { PortfolioManager } from "../components/admin/PortfolioManager";
import { TestimonialsManager } from "../components/admin/TestimonialsManager";

type Tab = "portfolio" | "leads" | "testimonials";

const TABS: { id: Tab; label: string }[] = [
  { id: "portfolio", label: "Portfolio" },
  { id: "leads", label: "Leads" },
  { id: "testimonials", label: "Testimonials" },
];

export function AdminPage() {
  const { loginStatus, login } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const [activeTab, setActiveTab] = useState<Tab>("portfolio");

  if (!isLoggedIn) {
    return (
      <section
        data-ocid="admin.page"
        className="min-h-[calc(100vh-72px)] flex items-center justify-center px-4"
      >
        <div
          data-ocid="admin.login_prompt"
          className="w-full max-w-sm text-center space-y-6 fade-in"
        >
          <div className="w-16 h-16 rounded-2xl glass-accent border-glow flex items-center justify-center mx-auto">
            <Shield size={28} className="text-accent" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display font-bold text-2xl text-foreground">
              Admin Access
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connect with Internet Identity to manage your portfolio, leads,
              and testimonials.
            </p>
          </div>
          <Button
            data-ocid="admin.login_button"
            onClick={login}
            size="lg"
            className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            <LogIn size={16} />
            Connect with Internet Identity
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      data-ocid="admin.page"
      className="min-h-[calc(100vh-72px)] px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="max-w-5xl mx-auto space-y-8 fade-in">
        {/* Page header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-accent" />
            <h1 className="font-display font-bold text-2xl text-foreground">
              Admin Dashboard
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Manage your portfolio cases, incoming leads, and client
            testimonials.
          </p>
        </div>

        {/* Tab nav */}
        <div
          data-ocid="admin.tabs"
          className="flex items-center gap-1 border-b border-border"
          role="tablist"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-ocid={`admin.${tab.id}_tab`}
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={[
                "px-4 py-2.5 text-sm font-medium transition-smooth relative -mb-px",
                activeTab === tab.id
                  ? "text-accent border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/20 rounded-t-md",
              ].join(" ")}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab panels */}
        <div
          className="rounded-2xl border border-border bg-card/30 p-6 min-h-[400px]"
          role="tabpanel"
        >
          {activeTab === "portfolio" && <PortfolioManager />}
          {activeTab === "leads" && <LeadsViewer />}
          {activeTab === "testimonials" && <TestimonialsManager />}
        </div>
      </div>
    </section>
  );
}
