import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useDeleteLead, useLeads } from "../../hooks/use-backend";

function formatDate(ts: bigint): string {
  // Backend timestamps are nanoseconds
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function LeadsViewer() {
  const { data: leads, isLoading } = useLeads();
  const deleteLead = useDeleteLead();
  const [confirmDeleteId, setConfirmDeleteId] = useState<bigint | null>(null);

  async function handleDelete(id: bigint) {
    try {
      await deleteLead.mutateAsync(id);
      toast.success("Lead deleted");
    } catch {
      toast.error("Failed to delete lead");
    } finally {
      setConfirmDeleteId(null);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {leads?.length ?? 0} lead{leads?.length !== 1 ? "s" : ""} received
      </p>

      {isLoading ? (
        <div data-ocid="leads.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : !leads?.length ? (
        <div
          data-ocid="leads.empty_state"
          className="rounded-xl border border-dashed border-border py-16 text-center"
        >
          <p className="text-muted-foreground text-sm">
            No leads submitted yet.
          </p>
          <p className="text-muted-foreground/60 text-xs mt-1">
            Leads submitted via the inquiry form will appear here.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm" data-ocid="leads.table">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">
                    Name
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">
                    Project Type
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">
                    Budget
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">
                    Submitted
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {leads.map((lead, idx) => (
                  <tr
                    key={String(lead.id)}
                    data-ocid={`leads.item.${idx + 1}`}
                    className="border-b border-border/50 last:border-0 hover:bg-muted/10 transition-smooth"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      {lead.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground break-all">
                      {lead.email}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {lead.projectType}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-accent">
                      {lead.budget}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {formatDate(lead.submittedAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {confirmDeleteId === lead.id ? (
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-xs text-muted-foreground">
                            Delete?
                          </span>
                          <Button
                            size="sm"
                            variant="destructive"
                            data-ocid={`leads.confirm_button.${idx + 1}`}
                            onClick={() => handleDelete(lead.id)}
                            disabled={deleteLead.isPending}
                            className="h-7 px-2 text-xs"
                          >
                            {deleteLead.isPending ? (
                              <Loader2 size={10} className="animate-spin" />
                            ) : (
                              "Confirm"
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            data-ocid={`leads.cancel_button.${idx + 1}`}
                            onClick={() => setConfirmDeleteId(null)}
                            className="h-7 px-2 text-xs"
                          >
                            No
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          variant="ghost"
                          data-ocid={`leads.delete_button.${idx + 1}`}
                          onClick={() => setConfirmDeleteId(lead.id)}
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                          aria-label="Delete lead"
                        >
                          <Trash2 size={13} />
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3" data-ocid="leads.list">
            {leads.map((lead, idx) => (
              <div
                key={String(lead.id)}
                data-ocid={`leads.item.${idx + 1}`}
                className="rounded-xl border border-border bg-card/40 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-sm text-foreground">
                      {lead.name}
                    </p>
                    <p className="text-xs text-muted-foreground break-all">
                      {lead.email}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-accent shrink-0">
                    {lead.budget}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{lead.projectType}</span>
                  <span>{formatDate(lead.submittedAt)}</span>
                </div>
                <div className="flex justify-end">
                  {confirmDeleteId === lead.id ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        Delete?
                      </span>
                      <Button
                        size="sm"
                        variant="destructive"
                        data-ocid={`leads.confirm_button.${idx + 1}`}
                        onClick={() => handleDelete(lead.id)}
                        disabled={deleteLead.isPending}
                        className="h-7 px-2 text-xs"
                      >
                        Confirm
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        data-ocid={`leads.cancel_button.${idx + 1}`}
                        onClick={() => setConfirmDeleteId(null)}
                        className="h-7 px-2 text-xs"
                      >
                        No
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="ghost"
                      data-ocid={`leads.delete_button.${idx + 1}`}
                      onClick={() => setConfirmDeleteId(lead.id)}
                      className="h-7 px-2 gap-1.5 text-xs text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 size={12} />
                      Delete
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
