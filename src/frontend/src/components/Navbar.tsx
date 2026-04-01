import { Button } from "@/components/ui/button";
import { Briefcase, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../hooks/useQueries";

interface NavbarProps {
  currentPage: "jobs" | "admin";
  onNavigate: (page: "jobs" | "admin") => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { login, clear, identity, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const isLoggedIn = !!identity;

  return (
    <header className="bg-navy text-navy-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate("jobs")}
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <div className="bg-teal/20 p-2 rounded-lg group-hover:bg-teal/30 transition-colors">
            <Briefcase className="h-5 w-5 text-teal" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Job Alerts
          </span>
        </button>

        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("jobs")}
            data-ocid="nav.link"
            className={`text-navy-foreground hover:bg-white/10 transition-colors ${
              currentPage === "jobs" ? "bg-white/10" : ""
            }`}
          >
            Browse Jobs
          </Button>

          {isLoggedIn && isAdmin && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate("admin")}
              data-ocid="nav.link"
              className={`text-navy-foreground hover:bg-white/10 transition-colors flex items-center gap-1.5 ${
                currentPage === "admin" ? "bg-white/10" : ""
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Admin Panel
            </Button>
          )}

          {isLoggedIn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={clear}
              data-ocid="nav.button"
              className="border-white/20 text-white hover:bg-white/10 hover:text-white flex items-center gap-1.5"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="nav.button"
              className="bg-teal hover:bg-teal/90 text-white border-0 flex items-center gap-1.5"
            >
              <LogIn className="h-4 w-4" />
              {isLoggingIn ? "Signing in..." : "Admin Login"}
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
