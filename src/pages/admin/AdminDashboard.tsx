import { Building2, Calendar, Users, Store, TrendingUp, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const stats = [
  { label: "Total Venues", value: "12", icon: Building2, change: "+2 this month", color: "text-primary" },
  { label: "Active Events", value: "8", icon: Calendar, change: "+3 this week", color: "text-accent" },
  { label: "Exhibitors", value: "156", icon: Store, change: "+24 this month", color: "text-warning" },
  { label: "Visitors", value: "2,340", icon: Users, change: "+180 today", color: "text-success" },
];

const recentEvents = [
  { name: "Tech Expo 2026", venue: "Convention Center", date: "Mar 28-30", status: "Active", exhibitors: 45 },
  { name: "Food & Bev Fair", venue: "Grand Hall", date: "Apr 5-7", status: "Upcoming", exhibitors: 32 },
  { name: "Auto Show", venue: "Metro Arena", date: "Apr 12-15", status: "Setup", exhibitors: 67 },
  { name: "Health Conference", venue: "City Center", date: "Apr 20-21", status: "Registration", exhibitors: 28 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Overview of your event management system</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="stat-card">
              <CardContent className="p-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold font-display mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-success" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-2.5 rounded-lg bg-secondary ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-lg font-display">Recent Events</CardTitle>
          <a href="/admin/events" className="text-sm text-primary flex items-center gap-1 hover:underline">
            View all <ArrowUpRight className="w-3 h-3" />
          </a>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Event</th>
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden sm:table-cell">Venue</th>
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Date</th>
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                  <th className="text-right py-3 px-2 text-muted-foreground font-medium hidden md:table-cell">Exhibitors</th>
                </tr>
              </thead>
              <tbody>
                {recentEvents.map((event) => (
                  <tr key={event.name} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-2 font-medium">{event.name}</td>
                    <td className="py-3 px-2 text-muted-foreground hidden sm:table-cell">{event.venue}</td>
                    <td className="py-3 px-2 text-muted-foreground">{event.date}</td>
                    <td className="py-3 px-2">
                      <span className={`status-badge ${event.status === "Active" ? "status-active" : "status-pending"}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right hidden md:table-cell">{event.exhibitors}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
