import { Calendar, CheckCircle, Clock, ClipboardList, Store } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const stats = [
  { label: "Applied Events", value: "5", icon: Calendar, color: "text-primary" },
  { label: "Approved Events", value: "3", icon: CheckCircle, color: "text-success" },
  { label: "Pending", value: "2", icon: Clock, color: "text-warning" },
  { label: "Leads Collected", value: "87", icon: ClipboardList, color: "text-accent" },
];

const events = [
  { name: "Tech Expo 2026", status: "Approved", slot: "A1", leads: 32 },
  { name: "Food & Bev Fair", status: "Approved", slot: "B3", leads: 45 },
  { name: "Auto Show", status: "Pending", slot: "—", leads: 0 },
  { name: "Health Conference", status: "Approved", slot: "C2", leads: 10 },
  { name: "Design Summit", status: "Pending", slot: "—", leads: 0 },
];

export default function ExhibitorDashboard() {
  return (
    <div className="space-y-8">
      <div className="page-header">
        <h1 className="page-title">Exhibitor Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here's your event overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="stat-card">
              <CardContent className="p-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                    <p className="text-3xl font-bold font-display mt-1">{s.value}</p>
                  </div>
                  <div className={`p-2.5 rounded-lg bg-secondary ${s.color}`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle className="text-lg font-display">My Events</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead><tr className="border-b">
              {["Event", "Status", "Slot", "Leads"].map(h => (
                <th key={h} className="text-left py-3 px-2 text-muted-foreground font-medium">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.name} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="py-3 px-2 font-medium">{e.name}</td>
                  <td className="py-3 px-2">
                    <span className={`status-badge ${e.status === "Approved" ? "status-active" : "status-pending"}`}>{e.status}</span>
                  </td>
                  <td className="py-3 px-2">{e.slot}</td>
                  <td className="py-3 px-2">{e.leads}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
