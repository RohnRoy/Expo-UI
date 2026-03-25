import { useState } from "react";
import { Store, Plus, Search, Eye, Ban, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

const mockExhibitors = [
  { id: 1, name: "TechCorp Solutions", company: "TechCorp Inc.", industry: "Technology", gst: "GST1234567", turnover: "$5M", contact: "+1-555-0101", email: "contact@techcorp.com", status: "Active", events: 5, logo: "TC" },
  { id: 2, name: "GreenEnergy Ltd", company: "GreenEnergy", industry: "Energy", gst: "GST7654321", turnover: "$2M", contact: "+1-555-0202", email: "info@greenenergy.com", status: "Active", events: 3, logo: "GE" },
  { id: 3, name: "AutoMax Industries", company: "AutoMax", industry: "Automotive", gst: "GST9876543", turnover: "$10M", contact: "+1-555-0303", email: "sales@automax.com", status: "Blacklisted", events: 8, logo: "AM" },
  { id: 4, name: "HealthFirst Inc", company: "HealthFirst", industry: "Healthcare", gst: "GST1357924", turnover: "$3M", contact: "+1-555-0404", email: "hr@healthfirst.com", status: "Inactive", events: 2, logo: "HF" },
  { id: 5, name: "FoodInc Global", company: "FoodInc", industry: "F&B", gst: "GST2468013", turnover: "$8M", contact: "+1-555-0505", email: "biz@foodinc.com", status: "Active", events: 6, logo: "FI" },
];

export default function AdminExhibitors() {
  const [search, setSearch] = useState("");
  const [selectedExhibitor, setSelectedExhibitor] = useState<typeof mockExhibitors[0] | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filtered = mockExhibitors.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));

  if (selectedExhibitor) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setSelectedExhibitor(null)}>← Back</Button>
          <h1 className="page-title">{selectedExhibitor.name}</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-xl font-bold text-primary font-display">
                  {selectedExhibitor.logo}
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg">{selectedExhibitor.company}</h2>
                  <span className={`status-badge ${selectedExhibitor.status === "Active" ? "status-active" : selectedExhibitor.status === "Blacklisted" ? "status-rejected" : "status-inactive"}`}>
                    {selectedExhibitor.status}
                  </span>
                </div>
              </div>
              {[
                ["Industry", selectedExhibitor.industry],
                ["GST Number", selectedExhibitor.gst],
                ["Annual Turnover", selectedExhibitor.turnover],
                ["Contact", selectedExhibitor.contact],
                ["Email", selectedExhibitor.email],
                ["Events Participated", String(selectedExhibitor.events)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between py-2 border-b last:border-0">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className="text-sm font-medium">{value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-display font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start gap-2"><CheckCircle className="w-4 h-4 text-success" />Activate</Button>
                <Button variant="outline" className="w-full justify-start gap-2"><Ban className="w-4 h-4 text-destructive" />Blacklist</Button>
                <Button variant="outline" className="w-full justify-start gap-2"><Eye className="w-4 h-4" />View Event History</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Exhibitor Management</h1>
          <p className="page-subtitle">Manage exhibitor registrations and profiles</p>
        </div>
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Add Exhibitor</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle className="font-display">Add Exhibitor</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-2">
              {["Exhibitor Name", "Company Name", "Business Type/Industry", "GST Number", "Annual Turnover", "Contact Number", "Email Address", "Website"].map((f) => (
                <div key={f}><Label>{f}</Label><Input placeholder={f} /></div>
              ))}
              <Button className="w-full" onClick={() => setShowForm(false)}>Add Exhibitor</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search exhibitors..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              {["Company", "Industry", "Contact", "Events", "Status", ""].map((h) => (
                <th key={h} className="text-left py-3 px-3 text-muted-foreground font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((ex, i) => (
              <motion.tr key={ex.id} className="border-b last:border-0 hover:bg-muted/50 cursor-pointer" onClick={() => setSelectedExhibitor(ex)}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{ex.logo}</div>
                    <div>
                      <p className="font-medium">{ex.company}</p>
                      <p className="text-xs text-muted-foreground">{ex.name}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-3 text-muted-foreground">{ex.industry}</td>
                <td className="py-3 px-3 text-muted-foreground">{ex.email}</td>
                <td className="py-3 px-3">{ex.events}</td>
                <td className="py-3 px-3">
                  <span className={`status-badge ${ex.status === "Active" ? "status-active" : ex.status === "Blacklisted" ? "status-rejected" : "status-inactive"}`}>{ex.status}</span>
                </td>
                <td className="py-3 px-3"><Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="w-4 h-4" /></Button></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
