import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { AdminPage } from "./pages/AdminPage";
import { JobsPage } from "./pages/JobsPage";

type Page = "jobs" | "admin";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("jobs");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      {currentPage === "jobs" ? <JobsPage /> : <AdminPage />}
      <footer className="bg-navy text-navy-foreground py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-white/50">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
