import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Building2,
  Calendar,
  DollarSign,
  ExternalLink,
  MapPin,
  Tag,
  X,
} from "lucide-react";
import type { Job } from "../backend.d";

interface JobDetailModalProps {
  job: Job | null;
  open: boolean;
  onClose: () => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Engineering: "bg-blue-100 text-blue-800",
  Design: "bg-purple-100 text-purple-800",
  Marketing: "bg-orange-100 text-orange-800",
  Finance: "bg-green-100 text-green-800",
  Sales: "bg-yellow-100 text-yellow-800",
  HR: "bg-pink-100 text-pink-800",
  Operations: "bg-gray-100 text-gray-800",
  Product: "bg-teal-100 text-teal-800",
  Legal: "bg-red-100 text-red-800",
  Other: "bg-slate-100 text-slate-800",
};

function formatDate(nanoseconds: bigint): string {
  const ms = Number(nanoseconds) / 1_000_000;
  const date = new Date(ms);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function JobDetailModal({ job, open, onClose }: JobDetailModalProps) {
  if (!job) return null;
  const categoryClass = CATEGORY_COLORS[job.category] ?? CATEGORY_COLORS.Other;

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => !v && onClose()}
      data-ocid="job_detail.dialog"
    >
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 pr-8">
            <div className="flex-1">
              <DialogTitle className="font-display text-2xl font-bold text-foreground leading-tight">
                {job.title}
              </DialogTitle>
              <div className="flex items-center gap-2 mt-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-base font-medium">{job.company}</span>
              </div>
            </div>
            <Badge
              className={`text-xs flex-shrink-0 ${categoryClass} border-0`}
            >
              <Tag className="h-3 w-3 mr-1" />
              {job.category}
            </Badge>
          </div>
        </DialogHeader>

        <Separator />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 text-teal flex-shrink-0" />
            <div>
              <div className="text-xs text-muted-foreground/70 uppercase tracking-wide font-medium">
                Location
              </div>
              <div className="text-foreground font-medium">{job.location}</div>
            </div>
          </div>
          {job.salaryRange && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4 text-teal flex-shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground/70 uppercase tracking-wide font-medium">
                  Salary
                </div>
                <div className="text-foreground font-medium">
                  {job.salaryRange}
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4 text-teal flex-shrink-0" />
            <div>
              <div className="text-xs text-muted-foreground/70 uppercase tracking-wide font-medium">
                Posted
              </div>
              <div className="text-foreground font-medium">
                {formatDate(job.postedAt)}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold text-base mb-2">Job Description</h3>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {job.description}
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            data-ocid="job_detail.close_button"
          >
            <X className="h-4 w-4 mr-1.5" />
            Close
          </Button>
          <Button
            className="flex-1 bg-teal hover:bg-teal/90 text-white border-0"
            onClick={() =>
              window.open(job.applyLink, "_blank", "noopener,noreferrer")
            }
            data-ocid="job_detail.primary_button"
          >
            <ExternalLink className="h-4 w-4 mr-1.5" />
            Apply Now
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
