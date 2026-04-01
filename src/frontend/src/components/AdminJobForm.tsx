import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { Job } from "../backend.d";

const CATEGORIES = [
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

interface AdminJobFormProps {
  initialData?: Job;
  onSubmit: (data: Omit<Job, "id" | "postedAt">) => Promise<void>;
  onCancel: () => void;
  isPending: boolean;
}

export function AdminJobForm({
  initialData,
  onSubmit,
  onCancel,
  isPending,
}: AdminJobFormProps) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    category: "Engineering",
    description: "",
    salaryRange: "",
    applyLink: "",
    isActive: true,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title,
        company: initialData.company,
        location: initialData.location,
        category: initialData.category,
        description: initialData.description,
        salaryRange: initialData.salaryRange,
        applyLink: initialData.applyLink,
        isActive: initialData.isActive,
      });
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  const update = (field: keyof typeof form, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="title">Job Title *</Label>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g. Senior Frontend Engineer"
            required
            data-ocid="admin.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company">Company *</Label>
          <Input
            id="company"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="e.g. Acme Corp"
            required
            data-ocid="admin.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="location">Location *</Label>
          <Input
            id="location"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="e.g. New York, NY (Remote)"
            required
            data-ocid="admin.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="category">Category *</Label>
          <Select
            value={form.category}
            onValueChange={(v) => update("category", v)}
          >
            <SelectTrigger data-ocid="admin.select">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="salary">Salary Range</Label>
          <Input
            id="salary"
            value={form.salaryRange}
            onChange={(e) => update("salaryRange", e.target.value)}
            placeholder="e.g. $80,000 – $120,000"
            data-ocid="admin.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="applyLink">Apply Link *</Label>
          <Input
            id="applyLink"
            type="url"
            value={form.applyLink}
            onChange={(e) => update("applyLink", e.target.value)}
            placeholder="https://careers.example.com/job/123"
            required
            data-ocid="admin.input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Describe the role, responsibilities, and requirements..."
          rows={5}
          required
          data-ocid="admin.textarea"
        />
      </div>

      <div className="flex items-center gap-3">
        <Switch
          id="isActive"
          checked={form.isActive}
          onCheckedChange={(v) => update("isActive", v)}
          data-ocid="admin.switch"
        />
        <Label htmlFor="isActive" className="cursor-pointer">
          Active (visible to job seekers)
        </Label>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
          data-ocid="admin.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isPending}
          className="flex-1 bg-teal hover:bg-teal/90 text-white border-0"
          data-ocid="admin.submit_button"
        >
          {isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? "Update Job" : "Create Job"}
        </Button>
      </div>
    </form>
  );
}
