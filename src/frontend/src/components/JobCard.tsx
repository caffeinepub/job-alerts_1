import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Building2,
  Calendar,
  DollarSign,
  ExternalLink,
  MapPin,
  Tag,
} from "lucide-react";
import type { Job } from "../backend.d";

interface JobCardProps {
  job: Job;
  index: number;
  onViewDetails: (job: Job) => void;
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
    month: "short",
    day: "numeric",
  });
}

export function JobCard({ job, index, onViewDetails }: JobCardProps) {
  const categoryClass = CATEGORY_COLORS[job.category] ?? CATEGORY_COLORS.Other;

  return (
    <Card
      className="shadow-card hover:shadow-md transition-shadow duration-200 border border-border flex flex-col h-full"
      data-ocid={`jobs.item.${index}`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-lg leading-snug text-foreground truncate">
              {job.title}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-muted-foreground text-sm">
              <Building2 className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{job.company}</span>
            </div>
          </div>
          <Badge className={`text-xs flex-shrink-0 ${categoryClass} border-0`}>
            <Tag className="h-3 w-3 mr-1" />
            {job.category}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-2">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{job.location}</span>
          </div>
          {job.salaryRange && (
            <div className="flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5 flex-shrink-0" />
              <span>{job.salaryRange}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{formatDate(job.postedAt)}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>
      </CardContent>

      <CardFooter className="pt-3 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onViewDetails(job)}
          data-ocid={`jobs.secondary_button.${index}`}
        >
          View Details
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-teal hover:bg-teal/90 text-white border-0"
          onClick={() =>
            window.open(job.applyLink, "_blank", "noopener,noreferrer")
          }
          data-ocid={`jobs.primary_button.${index}`}
        >
          <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
          Apply Now
        </Button>
      </CardFooter>
    </Card>
  );
}
