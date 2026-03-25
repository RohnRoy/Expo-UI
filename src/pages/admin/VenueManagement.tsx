import { useState } from "react";
import { Building2, Plus, Search, Edit, Trash2, MapPin, Users, LayoutGrid } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";

const mockVenues = [
  { id: 1, name: "Convention Center", address: "123 Main St, New York", contact: "John Smith", area: "50,000 sqft", halls: 5, events: 3, status: "Active" },
  { id: 2, name: "Grand Exhibition Hall", address: "456 Park Ave, Chicago", contact: "Jane Doe", area: "35,000 sqft", halls: 3, events: 2, status: "Active" },
  { id: 3, name: "Metro Arena", address: "789 Broadway, LA", contact: "Mike Brown", area: "80,000 sqft", halls: 8, events: 5, status: "Active" },
  { id: 4, name: "City Center Complex", address: "321 Oak Dr, Houston", contact: "Sarah Wilson", area: "25,000 sqft", halls: 2, events: 1, status: "Inactive" },
];

const mockHalls = [
  { id: 1, name: "Hall A", area: "10,000 sqft", capacity: 500 },
  { id: 2, name: "Hall B", area: "8,000 sqft", capacity: 400 },
  { id: 3, name: "Hall C", area: "12,000 sqft", capacity: 600 },
];

const facilities = ["Washrooms", "Parking", "Water", "AC", "Electricity", "WiFi", "Security", "Catering"];

export default function VenueManagement() {
  const [search, setSearch] = useState("");
  const [selectedVenue, setSelectedVenue] = useState<typeof mockVenues[0] | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filtered = mockVenues.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedVenue) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setSelectedVenue(null)}>← Back</Button>
          <div>
            <h1 className="page-title">{selectedVenue.name}</h1>
            <p className="page-subtitle">{selectedVenue.address}</p>
          </div>
        </div>

        <Tabs defaultValue="halls">
          <TabsList>
            <TabsTrigger value="halls">Halls</TabsTrigger>
            <TabsTrigger value="facilities">Facilities</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="halls" className="mt-4 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-semibold">Hall Management</h3>
              <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Hall</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockHalls.map((hall) => (
                <Card key={hall.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold">{hall.name}</h4>
                        <p className="text-sm text-muted-foreground">{hall.area}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          <Users className="w-3 h-3 inline mr-1" />Capacity: {hall.capacity}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="w-3 h-3" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="w-3 h-3" /></Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="facilities" className="mt-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display font-semibold mb-4">Facility Management</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {facilities.map((f, i) => (
                    <div key={f} className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="text-sm">{f}</span>
                      <Switch defaultChecked={i < 5} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="mt-4">
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Events created for this venue will appear here.</p>
                <Button className="mt-4" size="sm">
                  <Plus className="w-4 h-4 mr-1" /> Create Event
                </Button>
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
          <h1 className="page-title">Venue Management</h1>
          <p className="page-subtitle">Manage your venues, halls and facilities</p>
        </div>
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Add Venue</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">Add New Venue</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Venue Name</Label><Input placeholder="Convention Center" /></div>
                <div><Label>Contact Person</Label><Input placeholder="John Smith" /></div>
              </div>
              <div><Label>Address</Label><Input placeholder="123 Main St, City" /></div>
              <div className="grid grid-cols-3 gap-4">
                <div><Label>Total Area</Label><Input placeholder="50,000 sqft" /></div>
                <div><Label>Hall Count</Label><Input type="number" placeholder="5" /></div>
                <div><Label>Capacity</Label><Input type="number" placeholder="2000" /></div>
              </div>
              <Button className="w-full" onClick={() => setShowForm(false)}>Create Venue</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search venues..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((venue, i) => (
          <motion.div key={venue.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedVenue(venue)}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`status-badge ${venue.status === "Active" ? "status-active" : "status-inactive"}`}>
                    {venue.status}
                  </span>
                </div>
                <h3 className="font-semibold font-display">{venue.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" />{venue.address}
                </p>
                <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><LayoutGrid className="w-3 h-3" />{venue.halls} Halls</span>
                  <span>{venue.area}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { Calendar } from "lucide-react";
