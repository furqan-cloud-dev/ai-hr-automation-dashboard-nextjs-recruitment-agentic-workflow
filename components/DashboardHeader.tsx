import { Briefcase, Building2 } from "lucide-react";
import Link from "next/link";

export default function DashboardHeader() {
    return (
        <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Left Side: Logo */}
                <a href="/">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary p-2 text-primary-foreground">
                            <Building2 size={20} />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold leading-none">HR Dashboard</h1>
                        </div>
                    </div>
                </a>

                {/* Center: Navigation Buttons */}
                <nav className="flex items-center gap-4">
                    <Link
                        href="/hr/job-applications"
                        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                    >
                        <Briefcase size={18} />
                        <span>Created Jobs</span>
                    </Link>

                    <Link
                        href="/hr/candidates-submissions/0"
                        className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
                    >
                        <span>View Candidates Submissions</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}