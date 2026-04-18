import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, ExternalLink, Loader2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Category, type ClientCase } from "../../backend";
import {
  useAddPortfolioCase,
  useDeletePortfolioCase,
  usePortfolioCases,
  useUpdatePortfolioCase,
} from "../../hooks/use-backend";

type FormState = {
  projectTitle: string;
  imageUrl: string;
  category: Category;
  liveLink: string;
};

const emptyForm: FormState = {
  projectTitle: "",
  imageUrl: "",
  category: Category.UIUx,
  liveLink: "",
};

function validate(f: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!f.projectTitle.trim()) errors.projectTitle = "Project title is required";
  if (!f.imageUrl.trim()) errors.imageUrl = "Image URL is required";
  if (!f.liveLink.trim()) errors.liveLink = "Live link is required";
  return errors;
}

export function PortfolioManager() {
  const { data: cases, isLoading } = usePortfolioCases();
  const addCase = useAddPortfolioCase();
  const updateCase = useUpdatePortfolioCase();
  const deleteCase = useDeletePortfolioCase();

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

  function openEdit(c: ClientCase) {
    setForm({
      projectTitle: c.projectTitle,
      imageUrl: c.imageUrl,
      category: c.category,
      liveLink: c.liveLink,
    });
    setErrors({});
    setEditingId(c.id);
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
        await updateCase.mutateAsync({ id: editingId, ...form });
        toast.success("Portfolio case updated");
      } else {
        await addCase.mutateAsync(form);
        toast.success("Portfolio case added");
      }
      closeForm();
    } catch {
      toast.error("Failed to save portfolio case");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteCase.mutateAsync(id);
      toast.success("Portfolio case deleted");
    } catch {
      toast.error("Failed to delete portfolio case");
    } finally {
      setConfirmDeleteId(null);
    }
  }

  const isPending = addCase.isPending || updateCase.isPending;

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {cases?.length ?? 0} case{cases?.length !== 1 ? "s" : ""} in portfolio
        </p>
        <Button
          data-ocid="portfolio.add_button"
          onClick={openAdd}
          size="sm"
          className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Plus size={14} />
          Add New Case
        </Button>
      </div>

      {/* Inline form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          data-ocid="portfolio.form"
          className="rounded-xl border border-border bg-card/60 p-5 space-y-4"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display font-semibold text-sm text-foreground">
              {editingId !== null ? "Edit Case" : "New Portfolio Case"}
            </h3>
            <button
              type="button"
              onClick={closeForm}
              data-ocid="portfolio.close_button"
              className="p-1 rounded hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-smooth"
              aria-label="Close form"
            >
              <X size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="pf-title"
                className="text-xs text-muted-foreground"
              >
                Project Title *
              </Label>
              <Input
                id="pf-title"
                data-ocid="portfolio.title_input"
                placeholder="e.g. CloudSync Dashboard"
                value={form.projectTitle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, projectTitle: e.target.value }))
                }
                className="bg-muted/30 border-border focus:border-accent"
              />
              {errors.projectTitle && (
                <p
                  data-ocid="portfolio.title_field_error"
                  className="text-xs text-destructive"
                >
                  {errors.projectTitle}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="pf-category"
                className="text-xs text-muted-foreground"
              >
                Category *
              </Label>
              <select
                id="pf-category"
                data-ocid="portfolio.category_select"
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    category: e.target.value as Category,
                  }))
                }
                className="w-full h-10 rounded-md border border-border bg-muted/30 px-3 text-sm text-foreground focus:outline-none focus:border-accent transition-smooth"
              >
                <option value={Category.UIUx}>UI/UX</option>
                <option value={Category.FullStack}>Full-Stack</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="pf-image"
                className="text-xs text-muted-foreground"
              >
                Image URL *
              </Label>
              <Input
                id="pf-image"
                data-ocid="portfolio.image_input"
                placeholder="https://example.com/image.jpg"
                value={form.imageUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, imageUrl: e.target.value }))
                }
                className="bg-muted/30 border-border focus:border-accent"
              />
              {errors.imageUrl && (
                <p
                  data-ocid="portfolio.image_field_error"
                  className="text-xs text-destructive"
                >
                  {errors.imageUrl}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="pf-link"
                className="text-xs text-muted-foreground"
              >
                Live Project Link *
              </Label>
              <Input
                id="pf-link"
                data-ocid="portfolio.link_input"
                placeholder="https://yourproject.com"
                value={form.liveLink}
                onChange={(e) =>
                  setForm((f) => ({ ...f, liveLink: e.target.value }))
                }
                className="bg-muted/30 border-border focus:border-accent"
              />
              {errors.liveLink && (
                <p
                  data-ocid="portfolio.link_field_error"
                  className="text-xs text-destructive"
                >
                  {errors.liveLink}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={closeForm}
              data-ocid="portfolio.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isPending}
              data-ocid="portfolio.submit_button"
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
            >
              {isPending && <Loader2 size={12} className="animate-spin" />}
              {editingId !== null ? "Update Case" : "Add Case"}
            </Button>
          </div>
        </form>
      )}

      {/* List */}
      {isLoading ? (
        <div data-ocid="portfolio.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : !cases?.length ? (
        <div
          data-ocid="portfolio.empty_state"
          className="rounded-xl border border-dashed border-border py-12 text-center"
        >
          <p className="text-muted-foreground text-sm">
            No portfolio cases yet.
          </p>
          <p className="text-muted-foreground/60 text-xs mt-1">
            Add your first case using the button above.
          </p>
        </div>
      ) : (
        <div className="space-y-2" data-ocid="portfolio.list">
          {cases.map((c, idx) => (
            <div
              key={String(c.id)}
              data-ocid={`portfolio.item.${idx + 1}`}
              className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-border bg-card/40 px-4 py-3 hover:bg-card/60 transition-smooth"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm text-foreground truncate">
                    {c.projectTitle}
                  </span>
                  <span
                    className={[
                      "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                      c.category === Category.UIUx
                        ? "bg-accent/20 text-accent"
                        : "bg-primary/30 text-foreground",
                    ].join(" ")}
                  >
                    {c.category === Category.UIUx ? "UI/UX" : "Full-Stack"}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-muted-foreground truncate max-w-xs">
                    {c.imageUrl}
                  </span>
                  <a
                    href={c.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-accent hover:underline flex items-center gap-0.5 shrink-0"
                  >
                    <ExternalLink size={10} />
                    Live
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {confirmDeleteId === c.id ? (
                  <>
                    <span className="text-xs text-muted-foreground">
                      Delete?
                    </span>
                    <Button
                      size="sm"
                      variant="destructive"
                      data-ocid={`portfolio.confirm_button.${idx + 1}`}
                      onClick={() => handleDelete(c.id)}
                      disabled={deleteCase.isPending}
                      className="h-7 px-2 text-xs"
                    >
                      {deleteCase.isPending ? (
                        <Loader2 size={10} className="animate-spin" />
                      ) : (
                        "Confirm"
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      data-ocid={`portfolio.cancel_button.${idx + 1}`}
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
                      data-ocid={`portfolio.edit_button.${idx + 1}`}
                      onClick={() => openEdit(c)}
                      className="h-7 w-7 p-0 text-muted-foreground hover:text-accent"
                      aria-label="Edit case"
                    >
                      <Edit2 size={13} />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      data-ocid={`portfolio.delete_button.${idx + 1}`}
                      onClick={() => setConfirmDeleteId(c.id)}
                      className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                      aria-label="Delete case"
                    >
                      <Trash2 size={13} />
                    </Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
