import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Loader2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Testimonial } from "../../backend";
import {
  useAddTestimonial,
  useDeleteTestimonial,
  useTestimonials,
  useUpdateTestimonial,
} from "../../hooks/use-backend";
import { StarRating } from "./StarRating";

type FormState = {
  clientName: string;
  company: string;
  text: string;
  rating: number;
};

const emptyForm: FormState = {
  clientName: "",
  company: "",
  text: "",
  rating: 5,
};

function validate(f: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!f.clientName.trim()) errors.clientName = "Client name is required";
  if (!f.company.trim()) errors.company = "Company is required";
  if (!f.text.trim()) errors.text = "Testimonial text is required";
  if (f.rating < 1 || f.rating > 5) errors.rating = "Please select a rating";
  return errors;
}

export function TestimonialsManager() {
  const { data: testimonials, isLoading } = useTestimonials();
  const addTestimonial = useAddTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<bigint | null>(null);

  function openAdd() {
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(t: Testimonial) {
    setForm({
      clientName: t.clientName,
      company: t.company,
      text: t.text,
      rating: Number(t.rating),
    });
    setErrors({});
    setEditingId(t.id);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setErrors({});
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    try {
      if (editingId !== null) {
        await updateTestimonial.mutateAsync({
          id: editingId,
          clientName: form.clientName,
          company: form.company,
          text: form.text,
          rating: BigInt(form.rating),
        });
        toast.success("Testimonial updated");
      } else {
        await addTestimonial.mutateAsync({
          clientName: form.clientName,
          company: form.company,
          text: form.text,
          rating: BigInt(form.rating),
        });
        toast.success("Testimonial added");
      }
      closeForm();
    } catch {
      toast.error("Failed to save testimonial");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteTestimonial.mutateAsync(id);
      toast.success("Testimonial deleted");
    } catch {
      toast.error("Failed to delete testimonial");
    } finally {
      setConfirmDeleteId(null);
    }
  }

  const isPending = addTestimonial.isPending || updateTestimonial.isPending;

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {testimonials?.length ?? 0} testimonial
          {testimonials?.length !== 1 ? "s" : ""}
        </p>
        <Button
          data-ocid="testimonials.add_button"
          onClick={openAdd}
          size="sm"
          className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Plus size={14} />
          Add Testimonial
        </Button>
      </div>

      {/* Inline form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          data-ocid="testimonials.form"
          className="rounded-xl border border-border bg-card/60 p-5 space-y-4"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display font-semibold text-sm text-foreground">
              {editingId !== null ? "Edit Testimonial" : "New Testimonial"}
            </h3>
            <button
              type="button"
              onClick={closeForm}
              data-ocid="testimonials.close_button"
              className="p-1 rounded hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-smooth"
              aria-label="Close form"
            >
              <X size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="tm-name"
                className="text-xs text-muted-foreground"
              >
                Client Name *
              </Label>
              <Input
                id="tm-name"
                data-ocid="testimonials.name_input"
                placeholder="e.g. Sarah Chen"
                value={form.clientName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, clientName: e.target.value }))
                }
                className="bg-muted/30 border-border focus:border-accent"
              />
              {errors.clientName && (
                <p
                  data-ocid="testimonials.name_field_error"
                  className="text-xs text-destructive"
                >
                  {errors.clientName}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="tm-company"
                className="text-xs text-muted-foreground"
              >
                Company *
              </Label>
              <Input
                id="tm-company"
                data-ocid="testimonials.company_input"
                placeholder="e.g. Nexus Ventures"
                value={form.company}
                onChange={(e) =>
                  setForm((f) => ({ ...f, company: e.target.value }))
                }
                className="bg-muted/30 border-border focus:border-accent"
              />
              {errors.company && (
                <p
                  data-ocid="testimonials.company_field_error"
                  className="text-xs text-destructive"
                >
                  {errors.company}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tm-text" className="text-xs text-muted-foreground">
              Testimonial Text *
            </Label>
            <Textarea
              id="tm-text"
              data-ocid="testimonials.text_textarea"
              placeholder="What did the client say about their experience?"
              value={form.text}
              onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
              rows={3}
              className="bg-muted/30 border-border focus:border-accent resize-none"
            />
            {errors.text && (
              <p
                data-ocid="testimonials.text_field_error"
                className="text-xs text-destructive"
              >
                {errors.text}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Rating *</Label>
            <StarRating
              value={form.rating}
              onChange={(r) => setForm((f) => ({ ...f, rating: r }))}
              size={22}
            />
            {errors.rating && (
              <p
                data-ocid="testimonials.rating_field_error"
                className="text-xs text-destructive"
              >
                {errors.rating}
              </p>
            )}
          </div>

          <div className="flex gap-2 justify-end pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={closeForm}
              data-ocid="testimonials.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isPending}
              data-ocid="testimonials.submit_button"
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
            >
              {isPending && <Loader2 size={12} className="animate-spin" />}
              {editingId !== null ? "Update Testimonial" : "Add Testimonial"}
            </Button>
          </div>
        </form>
      )}

      {/* List */}
      {isLoading ? (
        <div data-ocid="testimonials.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-lg" />
          ))}
        </div>
      ) : !testimonials?.length ? (
        <div
          data-ocid="testimonials.empty_state"
          className="rounded-xl border border-dashed border-border py-12 text-center"
        >
          <p className="text-muted-foreground text-sm">No testimonials yet.</p>
          <p className="text-muted-foreground/60 text-xs mt-1">
            Add your first testimonial using the button above.
          </p>
        </div>
      ) : (
        <div className="space-y-3" data-ocid="testimonials.list">
          {testimonials.map((t, idx) => (
            <div
              key={String(t.id)}
              data-ocid={`testimonials.item.${idx + 1}`}
              className="rounded-xl border border-border bg-card/40 p-4 hover:bg-card/60 transition-smooth"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-medium text-sm text-foreground">
                      {t.clientName}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      · {t.company}
                    </span>
                    <StarRating value={Number(t.rating)} readonly size={13} />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {t.text}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {confirmDeleteId === t.id ? (
                    <>
                      <span className="text-xs text-muted-foreground">
                        Delete?
                      </span>
                      <Button
                        size="sm"
                        variant="destructive"
                        data-ocid={`testimonials.confirm_button.${idx + 1}`}
                        onClick={() => handleDelete(t.id)}
                        disabled={deleteTestimonial.isPending}
                        className="h-7 px-2 text-xs"
                      >
                        {deleteTestimonial.isPending ? (
                          <Loader2 size={10} className="animate-spin" />
                        ) : (
                          "Confirm"
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        data-ocid={`testimonials.cancel_button.${idx + 1}`}
                        onClick={() => setConfirmDeleteId(null)}
                        className="h-7 px-2 text-xs"
                      >
                        No
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        data-ocid={`testimonials.edit_button.${idx + 1}`}
                        onClick={() => openEdit(t)}
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-accent"
                        aria-label="Edit testimonial"
                      >
                        <Edit2 size={13} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        data-ocid={`testimonials.delete_button.${idx + 1}`}
                        onClick={() => setConfirmDeleteId(t.id)}
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                        aria-label="Delete testimonial"
                      >
                        <Trash2 size={13} />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
