import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

export default function PreferencesPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-foreground font-heading">
          Federation System Preferences ⚙️
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Configure default tournament formats, timezones, currency, and reporting metrics.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground">Standard Currency</label>
          <select className="w-full h-10 rounded-xl border border-input bg-background px-3 text-sm">
            <option>INR (₹) - Indian Rupee</option>
            <option>USD ($) - US Dollar</option>
            <option>EUR (€) - Euro</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground">Default Timezone</label>
          <select className="w-full h-10 rounded-xl border border-input bg-background px-3 text-sm">
            <option>Asia/Kolkata (IST +5:30)</option>
            <option>UTC / GMT</option>
          </select>
        </div>

        <Button className="rounded-xl font-semibold">Save Preferences</Button>
      </div>
    </div>
  );
}
