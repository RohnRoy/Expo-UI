import { useState } from "react";
import { Calendar, MapPin, Users, Search, Store } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";

const events = [
  { id: 1, name: "Tech Expo 2026", venue: "Convention Center", date: "Mar 28-30, 2026", category: "Expo", capacity: 50, applied: false },
  { id: 2, name: "Food & Beverage Fair", venue: "Grand Hall", date: "Apr 5-7, 2026", category: "Trade Fair", capacity: 35, applied: true },
  { id: 3, name: "Auto Show", venue: "Metro Arena", date: "Apr 12-15, 2026", category: "Expo", capacity: 70, applied: false },
  { id: 4, name: "Health Conference", venue: "City Center", date: "Apr 20-21, 2026", category: "Conference", capacity: 30, applied: true },
];

export default function ExhibitorEvents() {
  const [search, setSearch] = useState("");
  const [confirmEvent, setConfirmEvent] = useState<typeof events[0] | null>(null);
  const filtered = events.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Available Events</h1>
        <p className="page-subtitle">Browse and apply for upcoming events</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search events..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((event, i) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="secondary">{event.category}</Badge>
                  {event.applied && <span className="status-badge status-pending">Applied</span>}
                </div>
                <h3 className="font-display font-semibold text-lg">{event.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{event.venue}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" />{event.date}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1"><Store className="w-3 h-3" />{event.capacity} exhibitor slots</p>
                <div className="mt-4">
                  {event.applied ? (
                    <Button variant="outline" size="sm" disabled>Application Submitted</Button>
                  ) : (
                    <Button size="sm" onClick={() => setConfirmEvent(event)}>Apply Now</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!confirmEvent} onOpenChange={() => setConfirmEvent(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-display">Apply for {confirmEvent?.name}?</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Your application will be reviewed by the event admin. You'll be notified once approved.</p>
          <div className="flex gap-2 mt-4">
            <Button className="flex-1" onClick={() => setConfirmEvent(null)}>Confirm Application</Button>
            <Button variant="outline" className="flex-1" onClick={() => setConfirmEvent(null)}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
