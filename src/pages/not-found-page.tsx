import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center p-6">
      <span className="text-6xl mb-4">🏆</span>
      <h1 className="text-4xl font-extrabold text-foreground font-heading">
        404 - Page Not Found
      </h1>
      <p className="mt-2 text-sm text-muted-foreground max-w-md">
        The sports federation page or tournament record you are looking for does not exist or has been relocated.
      </p>
      <Button asChild className="mt-6 gap-2 rounded-xl">
        <Link to="/dashboard">
          <Home className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>
      </Button>
    </div>
  );
}
