import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, Check, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSubmitLead } from "../hooks/use-backend";
import type { InquiryFormData, InquiryStep } from "../types";

const PROJECT_TYPES = [
  {
    value: "UI/UX",
    label: "UI/UX Design",
    desc: "Interface design, prototyping & visual systems",
  },
  {
    value: "Full-Stack",
    label: "Full-Stack Build",
    desc: "End-to-end application development",
  },
  {
    value: "Other",
    label: "Other",
    desc: "Consulting, audits, or custom engagements",
  },
];

const BUDGET_RANGES = [
  { value: "Under $10K", label: "Under $10K" },
  { value: "$10K–$50K", label: "$10K – $50K" },
  { value: "$50K–$100K", label: "$50K – $100K" },
  { value: "$100K+", label: "$100K+" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  initialServiceType?: string;
}

export function InquiryModal({
  open,
  onClose,
  initialServiceType = "",
}: Props) {
  const [step, setStep] = useState<InquiryStep>(1);
  const [form, setForm] = useState<InquiryFormData>({
    projectType: initialServiceType,
    budget: "",
    name: "",
    email: "",
  });

  // Sync projectType when initialServiceType changes (e.g. different service)
  useEffect(() => {
    if (open) {
      setForm((f) => ({ ...f, projectType: initialServiceType }));
    }
  }, [open, initialServiceType]);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const submitLead = useSubmitLead();

  function reset() {
    setStep(1);
    setForm({ projectType: "", budget: "", name: "", email: "" });
    setErrors({});
    setSubmitted(false);
    onClose();
  }

  function canAdvance() {
    if (step === 1) return !!form.projectType;
    if (step === 2) return !!form.budget;
    if (step === 3) return !!form.name && !!form.email;
    return false;
  }

  function validateStep3() {
    const errs: { name?: string; email?: string } = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit() {
    if (!validateStep3()) return;
    try {
      await submitLead.mutateAsync({
        name: form.name,
        email: form.email,
        projectType: form.projectType,
        budget: form.budget,
      });
      setSubmitted(true);
    } catch {
      // error handled via mutation state
    }
  }

  if (!open) return null;

  return (
    <dialog
      data-ocid="inquiry.dialog"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-transparent w-full h-full max-w-none max-h-none m-0"
      aria-label="Launch Project Inquiry"
      open
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
        onClick={reset}
        onKeyUp={(e) => e.key === "Escape" && reset()}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-lg glass rounded-2xl border border-foreground/10 shadow-[0_0_80px_rgba(0,180,216,0.1)] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-foreground/8">
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              {submitted ? "You're In!" : "Launch a Project"}
            </h2>
            {!submitted && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Step {step} of 3
              </p>
            )}
          </div>
          <button
            type="button"
            data-ocid="inquiry.close_button"
            onClick={reset}
            aria-label="Close"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
          >
            <X size={18} />
          </button>
        </div>

        {/* Progress bar */}
        {!submitted && (
          <div className="h-1 bg-muted/40 mx-6 mt-4 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={false}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-6">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                data-ocid="inquiry.success_state"
                className="text-center py-6"
              >
                <div className="w-16 h-16 rounded-full glass-accent border border-accent/40 flex items-center justify-center mx-auto mb-5 shadow-[0_0_30px_rgba(0,180,216,0.3)]">
                  <Check size={28} className="text-accent" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-2">
                  Inquiry Submitted!
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-6">
                  Thanks, {form.name}! We've received your project inquiry and
                  will reach out to{" "}
                  <span className="text-accent">{form.email}</span> within 24
                  hours.
                </p>
                <Button
                  data-ocid="inquiry.confirm_button"
                  onClick={reset}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Close
                </Button>
              </motion.div>
            ) : step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-muted-foreground mb-4">
                  What type of project are you looking to build?
                </p>

                {/* If opened from a service card, show pre-selected service first */}
                {initialServiceType &&
                  !PROJECT_TYPES.some(
                    (p) => p.value === initialServiceType,
                  ) && (
                    <button
                      type="button"
                      data-ocid="inquiry.project_type.preselected"
                      className="w-full text-left rounded-xl p-4 border transition-all duration-200 border-accent/60 glass-accent shadow-[0_0_20px_rgba(0,180,216,0.15)] mb-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-foreground">
                          {initialServiceType}
                        </span>
                        <Check size={14} className="text-accent" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Selected service — we'll tailor our proposal to this.
                      </p>
                    </button>
                  )}

                <div
                  className="space-y-3"
                  data-ocid="inquiry.project_type_list"
                >
                  {PROJECT_TYPES.map(({ value, label, desc }) => (
                    <button
                      key={value}
                      type="button"
                      data-ocid={`inquiry.project_type.${value.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
                      onClick={() =>
                        setForm((f) => ({ ...f, projectType: value }))
                      }
                      className={[
                        "w-full text-left rounded-xl p-4 border transition-all duration-200",
                        form.projectType === value
                          ? "border-accent/60 glass-accent shadow-[0_0_20px_rgba(0,180,216,0.15)]"
                          : "border-border glass-muted hover:border-foreground/20",
                      ].join(" ")}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-foreground">
                          {label}
                        </span>
                        {form.projectType === value && (
                          <Check size={14} className="text-accent" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {desc}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : step === 2 ? (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-muted-foreground mb-4">
                  What's your estimated budget for this project?
                </p>
                <div
                  className="grid grid-cols-2 gap-3"
                  data-ocid="inquiry.budget_list"
                >
                  {BUDGET_RANGES.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      data-ocid={`inquiry.budget.${value.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
                      onClick={() => setForm((f) => ({ ...f, budget: value }))}
                      className={[
                        "rounded-xl p-4 border text-center transition-all duration-200",
                        form.budget === value
                          ? "border-accent/60 glass-accent shadow-[0_0_20px_rgba(0,180,216,0.15)]"
                          : "border-border glass-muted hover:border-foreground/20",
                      ].join(" ")}
                    >
                      <span className="font-semibold text-sm text-foreground">
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-muted-foreground mb-4">
                  Almost there — tell us how to reach you.
                </p>

                <div>
                  <Label htmlFor="inq-name" className="text-sm mb-1.5 block">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="inq-name"
                    data-ocid="inquiry.name_input"
                    placeholder="Jane Smith"
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }));
                      if (errors.name)
                        setErrors((e2) => ({ ...e2, name: undefined }));
                    }}
                    className={[
                      "bg-muted/30 border-border focus:border-accent",
                      errors.name ? "border-destructive" : "",
                    ].join(" ")}
                  />
                  {errors.name && (
                    <p
                      data-ocid="inquiry.name_field_error"
                      className="text-xs text-destructive mt-1"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="inq-email" className="text-sm mb-1.5 block">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="inq-email"
                    type="email"
                    data-ocid="inquiry.email_input"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, email: e.target.value }));
                      if (errors.email)
                        setErrors((e2) => ({ ...e2, email: undefined }));
                    }}
                    className={[
                      "bg-muted/30 border-border focus:border-accent",
                      errors.email ? "border-destructive" : "",
                    ].join(" ")}
                  />
                  {errors.email && (
                    <p
                      data-ocid="inquiry.email_field_error"
                      className="text-xs text-destructive mt-1"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <Label className="text-sm mb-1.5 block">Budget</Label>
                  <Input
                    value={form.budget}
                    readOnly
                    data-ocid="inquiry.budget_input"
                    className="bg-muted/20 border-border text-muted-foreground cursor-default"
                  />
                </div>

                {submitLead.isError && (
                  <p
                    data-ocid="inquiry.error_state"
                    className="text-xs text-destructive"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        {!submitted && (
          <div className="px-6 pb-6 flex items-center justify-between gap-3">
            {step > 1 ? (
              <Button
                data-ocid="inquiry.back_button"
                variant="ghost"
                size="sm"
                onClick={() => setStep((s) => (s - 1) as InquiryStep)}
                className="gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft size={14} />
                Back
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button
                data-ocid="inquiry.next_button"
                disabled={!canAdvance()}
                onClick={() => setStep((s) => (s + 1) as InquiryStep)}
                className="bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-40 gap-1.5"
              >
                Next
                <ArrowRight size={14} />
              </Button>
            ) : (
              <Button
                data-ocid="inquiry.submit_button"
                disabled={!canAdvance() || submitLead.isPending}
                onClick={handleSubmit}
                className="bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-40 gap-1.5"
              >
                {submitLead.isPending ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Submit Inquiry
                    <ArrowRight size={14} />
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </dialog>
  );
}
