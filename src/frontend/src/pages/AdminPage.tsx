import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Loader2,
  Pencil,
  Plus,
  Shield,
  ToggleLeft,
  ToggleRight,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Job } from "../backend.d";
import { AdminJobForm } from "../components/AdminJobForm";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCreateJob,
  useDeleteJob,
  useGetAllJobs,
  useIsCallerAdmin,
  useUpdateJob,
} from "../hooks/useQueries";

const ADMIN_SKELETON_KEYS = ["ask-a", "ask-b", "ask-c", "ask-d"];

export function AdminPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: jobs = [], isLoading: jobsLoading } = useGetAllJobs();
  const createJob = useCreateJob();
  const updateJob = useUpdateJob();
  const deleteJob = useDeleteJob();

  const [createOpen, setCreateOpen] = useState(false);
  const [editJob, setEditJob] = useState<Job | null>(null);
  const [deleteJobTarget, setDeleteJobTarget] = useState<Job | null>(null);

  const isLoggedIn = !!identity;

  if (!isLoggedIn) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-sm">
          <Shield className="mx-auto h-14 w-14 text-teal mb-4" />
          <h2 className="font-display text-2xl font-bold mb-2">
            Admin Access Required
          </h2>
          <p className="text-muted-foreground mb-6">
            Log in to manage job alerts on this platform.
          </p>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="bg-teal hover:bg-teal/90 text-white border-0"
            data-ocid="admin.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Signing in...
              </>
            ) : (
              "Login with Internet Identity"
            )}
          </Button>
        </div>
      </main>
    );
  }

  if (adminLoading) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <Loader2
          className="h-8 w-8 animate-spin text-teal"
          data-ocid="admin.loading_state"
        />
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center">
          <Shield className="mx-auto h-14 w-14 text-destructive mb-4 opacity-60" />
          <h2 className="font-display text-2xl font-bold mb-2">
            Access Denied
          </h2>
          <p className="text-muted-foreground">
            You do not have admin privileges.
          </p>
        </div>
      </main>
    );
  }

  const handleCreate = async (data: Omit<Job, "id" | "postedAt">) => {
    try {
      await createJob.mutateAsync({
        ...data,
        id: BigInt(0),
        postedAt: BigInt(Date.now()) * BigInt(1_000_000),
      });
      toast.success("Job created successfully");
      setCreateOpen(false);
    } catch {
      toast.error("Failed to create job");
    }
  };

  const handleUpdate = async (data: Omit<Job, "id" | "postedAt">) => {
    if (!editJob) return;
    try {
      await updateJob.mutateAsync({
        id: editJob.id,
        ...data,
      });
      toast.success("Job updated successfully");
      setEditJob(null);
    } catch {
      toast.error("Failed to update job");
    }
  };

  const handleDelete = async () => {
    if (!deleteJobTarget) return;
    try {
      await deleteJob.mutateAsync(deleteJobTarget.id);
      toast.success("Job deleted");
      setDeleteJobTarget(null);
    } catch {
      toast.error("Failed to delete job");
    }
  };

  const handleToggleActive = async (job: Job) => {
    try {
      await updateJob.mutateAsync({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        category: job.category,
        description: job.description,
        salaryRange: job.salaryRange,
        applyLink: job.applyLink,
        isActive: !job.isActive,
      });
      toast.success(`Job ${job.isActive ? "deactivated" : "activated"}`);
    } catch {
      toast.error("Failed to update job status");
    }
  };

  return (
    <main className="flex-1 py-8 px-4">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground mt-1">Manage job listings</p>
          </div>
          <Button
            onClick={() => setCreateOpen(true)}
            className="bg-teal hover:bg-teal/90 text-white border-0"
            data-ocid="admin.open_modal_button"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Job
          </Button>
        </div>

        {jobsLoading ? (
          <div className="space-y-3">
            {ADMIN_SKELETON_KEYS.map((k) => (
              <Skeleton
                key={k}
                className="h-20 rounded-xl"
                data-ocid="admin.loading_state"
              />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="admin.empty_state"
          >
            <p className="text-lg font-medium">No jobs yet</p>
            <p className="text-sm mt-1">Create your first job listing.</p>
          </div>
        ) : (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {jobs.map((job, i) => (
              <motion.div
                key={String(job.id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                data-ocid={`admin.item.${i + 1}`}
              >
                <Card className="border border-border">
                  <CardHeader className="py-3 px-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CardTitle className="text-base font-semibold truncate">
                            {job.title}
                          </CardTitle>
                          <Badge
                            variant={job.isActive ? "default" : "secondary"}
                            className={
                              job.isActive
                                ? "bg-teal text-white text-xs"
                                : "text-xs"
                            }
                          >
                            {job.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {job.company} · {job.location} · {job.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleActive(job)}
                          title={job.isActive ? "Deactivate" : "Activate"}
                          data-ocid={`admin.toggle.${i + 1}`}
                        >
                          {job.isActive ? (
                            <ToggleRight className="h-5 w-5 text-teal" />
                          ) : (
                            <ToggleLeft className="h-5 w-5 text-muted-foreground" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditJob(job)}
                          data-ocid={`admin.edit_button.${i + 1}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeleteJobTarget(job)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          data-ocid={`admin.delete_button.${i + 1}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Create Job Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Create New Job Alert
            </DialogTitle>
          </DialogHeader>
          <AdminJobForm
            onSubmit={handleCreate}
            onCancel={() => setCreateOpen(false)}
            isPending={createJob.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Job Dialog */}
      <Dialog open={!!editJob} onOpenChange={(v) => !v && setEditJob(null)}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Edit Job Alert
            </DialogTitle>
          </DialogHeader>
          {editJob && (
            <AdminJobForm
              initialData={editJob}
              onSubmit={handleUpdate}
              onCancel={() => setEditJob(null)}
              isPending={updateJob.isPending}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteJobTarget}
        onOpenChange={(v) => !v && setDeleteJobTarget(null)}
      >
        <AlertDialogContent data-ocid="admin.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this job?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete{" "}
              <strong>{deleteJobTarget?.title}</strong> at{" "}
              {deleteJobTarget?.company}. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="admin.confirm_button"
            >
              {deleteJob.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
