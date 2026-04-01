import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BriefcaseBusiness,
  Filter,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Job } from "../backend.d";
import { JobCard } from "../components/JobCard";
import { JobDetailModal } from "../components/JobDetailModal";
import { useSearchActiveJobsByCategoryAndKeyword } from "../hooks/useQueries";

const CATEGORIES = [
  "all",
  "Engineering",
  "Design",
  "Marketing",
  "Finance",
  "Sales",
  "HR",
  "Operations",
  "Product",
  "Legal",
  "Other",
];

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

export function JobsPage() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const { data: jobs = [], isLoading } =
    useSearchActiveJobsByCategoryAndKeyword(
      category === "all" ? "" : category,
      debouncedKeyword,
    );

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    clearTimeout((window as any).__kw_timer);
    (window as any).__kw_timer = setTimeout(
      () => setDebouncedKeyword(value),
      400,
    );
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setDetailOpen(true);
  };

  const totalActive = jobs.length;

  return (
    <main className="flex-1">
      {/* Hero section */}
      <section className="bg-navy text-navy-foreground py-14 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-3"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Find Your Next Opportunity
          </motion.h1>
          <motion.p
            className="text-white/70 text-lg mb-8 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Browse curated job alerts from top companies. Updated daily.
          </motion.p>

          <motion.div
            className="bg-white rounded-xl p-4 shadow-xl max-w-3xl mx-auto flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs, companies, keywords..."
                value={keyword}
                onChange={(e) => handleKeywordChange(e.target.value)}
                className="pl-9 border-border"
                data-ocid="jobs.search_input"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="sm:w-48" data-ocid="jobs.select">
                <SlidersHorizontal className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        </div>
      </section>

      {/* Results section */}
      <section className="py-10 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {isLoading
                  ? "Loading..."
                  : `${totalActive} job${totalActive !== 1 ? "s" : ""} found`}
              </span>
            </div>
            {(keyword || category !== "all") && (
              <button
                type="button"
                className="text-sm text-teal hover:underline"
                onClick={() => {
                  setKeyword("");
                  setDebouncedKeyword("");
                  setCategory("all");
                }}
              >
                Clear filters
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKELETON_KEYS.map((k) => (
                <Skeleton
                  key={k}
                  className="h-56 rounded-xl"
                  data-ocid="jobs.loading_state"
                />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="jobs.empty_state"
            >
              <BriefcaseBusiness className="mx-auto h-12 w-12 mb-4 opacity-30" />
              <p className="text-lg font-medium">No jobs found</p>
              <p className="text-sm mt-1">
                {keyword || category !== "all"
                  ? "Try adjusting your search filters"
                  : "Check back soon for new openings"}
              </p>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {jobs.map((job, i) => (
                <motion.div
                  key={String(job.id)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                >
                  <JobCard
                    job={job}
                    index={i + 1}
                    onViewDetails={handleViewDetails}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <JobDetailModal
        job={selectedJob}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </main>
  );
}
