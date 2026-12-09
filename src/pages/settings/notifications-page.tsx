import { Bell, Mail, Trophy, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotificationsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-foreground font-heading">
          Notification Preferences 🔔
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Select which alerts, sanctions notices, and tournament updates you receive.
        </p>
      </div>

      <div className="space-y-3">
        {[
          {
            title: "Tournament Sanction Requests",
            desc: "Receive instant email when a state or district submits a new tournament license.",
            defaultChecked: true,
          },
          {
            title: "Athlete KYC Approvals",
            desc: "Daily digest of new player verification submissions.",
            defaultChecked: true,
          },
          {
            title: "Club Affiliation Expiry Notices",
            desc: "Alerts 30 days prior to club accreditation renewal deadlines.",
            defaultChecked: false,
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex items-start justify-between rounded-xl border border-border/80 p-4 bg-background/50"
          >
            <div>
              <p className="text-sm font-bold text-foreground">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
            </div>
            <input
              type="checkbox"
              defaultChecked={item.defaultChecked}
              className="h-4 w-4 rounded text-primary focus:ring-primary cursor-pointer mt-1"
            />
          </div>
        ))}
      </div>

      <Button className="rounded-xl font-semibold">Save Notification Settings</Button>
    </div>
  );
}
