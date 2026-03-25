import { useState } from "react";
import { Calendar, MapPin, Search, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

const events = [
  { id: 1, name: "Tech Expo 2026", venue: "Convention Center, New York", date: "Mar 28-30, 2026", category: "Expo", visitors: 1200, applied: false },
  { id: 2, name: "Food & Beverage Fair", venue: "Grand Hall, Chicago", date: "Apr 5-7, 2026", category: "Trade Fair", visitors: 800, applied: true },
  { id: 3, name: "International Auto Show", venue: "Metro Arena, LA", date: "Apr 12-15, 2026", category: "Expo", visitors: 2500, applied: false },
  { id: 4, name: "Health & Wellness Conference", venue: "City Center, Houston", date: "Apr 20-21, 2026", category: "Conference", visitors: 450, applied: false },
];

export default function VisitorEvents() {
  const [search, setSearch] = useState("");
  const [applyEvent, setApplyEvent] = useState<typeof events[0] | null>(null);
  const filtered = events.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Upcoming Events</h1>
        <p className="page-subtitle">Discover and register for events</p>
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
                  {event.applied && <span className="status-badge status-active">Registered</span>}
                </div>
                <h3 className="font-display font-semibold text-lg">{event.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{event.venue}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" />{event.date}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" />{event.visitors} visitors expected</p>
                <div className="mt-4">
                  {event.applied ? (
                    <Button variant="outline" size="sm" disabled>Already Registered</Button>
                  ) : (
                    <Button size="sm" onClick={() => setApplyEvent(event)}>Register Now</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!applyEvent} onOpenChange={() => setApplyEvent(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-display">Register for {applyEvent?.name}</DialogTitle></DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Full Name</Label><Input placeholder="Your name" /></div>
              <div><Label>Email</Label><Input type="email" placeholder="you@email.com" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Phone</Label><Input placeholder="+1 234 567" /></div>
              <div><Label>Company</Label><Input placeholder="Company name" /></div>
            </div>
            <div><Label>Designation</Label><Input placeholder="Your role" /></div>
            <Button className="w-full" onClick={() => setApplyEvent(null)}>Submit Registration</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
