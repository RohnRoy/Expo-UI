import { useState } from "react";
import { Calendar, Plus, Search, Users, Store, Eye, Clock, Settings, QrCode, CreditCard, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const mockEvents = [
  { id: 1, name: "Tech Expo 2026", code: "TECH26", category: "Expo", venue: "Convention Center", start: "Mar 28", end: "Mar 30", status: "Active", exhibitors: 45, visitors: 1200 },
  { id: 2, name: "Food & Beverage Fair", code: "FBF26", category: "Trade Fair", venue: "Grand Hall", start: "Apr 5", end: "Apr 7", status: "Upcoming", exhibitors: 32, visitors: 800 },
  { id: 3, name: "International Auto Show", code: "IAS26", category: "Expo", venue: "Metro Arena", start: "Apr 12", end: "Apr 15", status: "Setup", exhibitors: 67, visitors: 0 },
  { id: 4, name: "Health & Wellness Conf", code: "HWC26", category: "Conference", venue: "City Center", start: "Apr 20", end: "Apr 21", status: "Registration", exhibitors: 28, visitors: 450 },
];

const mockSlots = [
  { id: "A1", area: "100 sqft", price: "$500", status: "Booked", exhibitor: "TechCorp" },
  { id: "A2", area: "100 sqft", price: "$500", status: "Available", exhibitor: null },
  { id: "B1", area: "200 sqft", price: "$900", status: "Booked", exhibitor: "FoodInc" },
  { id: "B2", area: "200 sqft", price: "$900", status: "Reserved", exhibitor: "AutoMax" },
  { id: "C1", area: "150 sqft", price: "$700", status: "Available", exhibitor: null },
  { id: "C2", area: "150 sqft", price: "$700", status: "Booked", exhibitor: "MediCare" },
];

const exhibitorApplications = [
  { id: 1, name: "TechCorp Solutions", contact: "alex@techcorp.com", status: "Approved", slot: "A1", payment: "Paid" },
  { id: 2, name: "GreenEnergy Ltd", contact: "info@green.com", status: "Pending", slot: null, payment: "Unpaid" },
  { id: 3, name: "AutoMax Industries", contact: "sales@auto.com", status: "Approved", slot: "B2", payment: "Partial" },
  { id: 4, name: "HealthFirst Inc", contact: "hr@health.com", status: "Rejected", slot: null, payment: "N/A" },
];

const statusColor = (s: string) => {
  switch (s) {
    case "Active": return "status-active";
    case "Upcoming": case "Setup": case "Registration": return "status-pending";
    default: return "status-inactive";
  }
};

export default function EventManagement() {
  const [search, setSearch] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<typeof mockEvents[0] | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filtered = mockEvents.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));

  if (selectedEvent) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setSelectedEvent(null)}>← Back</Button>
          <div>
            <h1 className="page-title">{selectedEvent.name}</h1>
            <p className="page-subtitle">{selectedEvent.venue} · {selectedEvent.start} - {selectedEvent.end}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Exhibitors", value: selectedEvent.exhibitors, icon: Store },
            { label: "Visitors", value: selectedEvent.visitors, icon: Users },
            { label: "Slots", value: mockSlots.length, icon: Settings },
            { label: "Status", value: selectedEvent.status, icon: Clock },
          ].map((s) => (
            <Card key={s.label} className="stat-card">
              <CardContent className="p-0 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary">
                  <s.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="font-semibold">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="slots">
          <TabsList>
            <TabsTrigger value="slots">Slots</TabsTrigger>
            <TabsTrigger value="exhibitors">Exhibitor Applications</TabsTrigger>
            <TabsTrigger value="visitors">Visitor Registration</TabsTrigger>
            <TabsTrigger value="qr">QR Codes</TabsTrigger>
          </TabsList>

          <TabsContent value="slots" className="mt-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-semibold">Slot Management</h3>
              <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Slot</Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {mockSlots.map((slot) => (
                <Card key={slot.id} className={`cursor-pointer transition-colors ${slot.status === "Available" ? "border-accent/50 hover:border-accent" : slot.status === "Booked" ? "border-primary/30 bg-primary/5" : "border-warning/30 bg-warning/5"}`}>
                  <CardContent className="p-3 text-center">
                    <p className="font-bold font-display text-lg">{slot.id}</p>
                    <p className="text-xs text-muted-foreground">{slot.area}</p>
                    <p className="text-xs font-medium mt-1">{slot.price}</p>
                    <span className={`status-badge mt-2 text-[10px] ${slot.status === "Available" ? "status-active" : slot.status === "Booked" ? "status-pending" : "status-inactive"}`}>
                      {slot.status}
                    </span>
                    {slot.exhibitor && <p className="text-[10px] text-muted-foreground mt-1">{slot.exhibitor}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="exhibitors" className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Company</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden md:table-cell">Contact</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden sm:table-cell">Slot</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden sm:table-cell">Payment</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {exhibitorApplications.map((app) => (
                    <tr key={app.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="py-3 px-2 font-medium">{app.name}</td>
                      <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">{app.contact}</td>
                      <td className="py-3 px-2">
                        <span className={`status-badge ${app.status === "Approved" ? "status-active" : app.status === "Pending" ? "status-pending" : "status-rejected"}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 hidden sm:table-cell">{app.slot || "—"}</td>
                      <td className="py-3 px-2 hidden sm:table-cell">
                        <span className={`text-xs ${app.payment === "Paid" ? "text-success" : app.payment === "Partial" ? "text-warning" : "text-muted-foreground"}`}>{app.payment}</span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className="flex justify-end gap-1">
                          {app.status === "Pending" && (
                            <>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-success"><CheckCircle className="w-4 h-4" /></Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><XCircle className="w-4 h-4" /></Button>
                            </>
                          )}
                          <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="w-4 h-4" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="visitors" className="mt-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display font-semibold mb-4">Registration Form Builder</h3>
                <div className="grid grid-cols-2 gap-4">
                  {["Full Name", "Email", "Phone", "Company", "Designation", "City"].map((field) => (
                    <div key={field} className="p-3 rounded-lg border bg-muted/30 flex items-center justify-between">
                      <span className="text-sm">{field}</span>
                      <Badge variant="secondary" className="text-[10px]">Required</Badge>
                    </div>
                  ))}
                </div>
                <Button className="mt-4" size="sm" variant="outline"><Plus className="w-4 h-4 mr-1" /> Add Field</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="qr" className="mt-4">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-48 h-48 mx-auto border-2 border-dashed rounded-xl flex items-center justify-center mb-4">
                  <QrCode className="w-24 h-24 text-muted-foreground/30" />
                </div>
                <p className="text-muted-foreground">QR codes are generated when visitors register</p>
                <Button className="mt-4" size="sm">Generate Sample QR</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Event Management</h1>
          <p className="page-subtitle">Create and manage events across venues</p>
        </div>
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Create Event</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Create New Event</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Event Name</Label><Input placeholder="Tech Expo 2026" /></div>
                <div><Label>Short Code</Label><Input placeholder="TECH26" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="expo">Expo</SelectItem>
                      <SelectItem value="trade">Trade Fair</SelectItem>
                      <SelectItem value="conf">Conference</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Venue</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cc">Convention Center</SelectItem>
                      <SelectItem value="gh">Grand Hall</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Start Date</Label><Input type="date" /></div>
                <div><Label>End Date</Label><Input type="date" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Organizer Name</Label><Input placeholder="Organizer" /></div>
                <div><Label>Organizer Contact</Label><Input placeholder="+1 234 567 890" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Visitor Capacity</Label><Input type="number" placeholder="1000" /></div>
                <div><Label>Exhibitor Capacity</Label><Input type="number" placeholder="50" /></div>
              </div>
              <Button className="w-full" onClick={() => setShowForm(false)}>Create Event</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search events..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((event, i) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedEvent(event)}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">{event.category}</Badge>
                  <span className={`status-badge ${statusColor(event.status)}`}>{event.status}</span>
                </div>
                <h3 className="font-semibold font-display text-lg">{event.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{event.venue}</p>
                <p className="text-sm text-muted-foreground">{event.start} - {event.end}, 2026</p>
                <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Store className="w-3 h-3" />{event.exhibitors} exhibitors</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{event.visitors} visitors</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
