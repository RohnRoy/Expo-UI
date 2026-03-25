import { useState } from "react";
import { Search, Globe, Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";

const exhibitors = [
  { id: 1, name: "TechCorp Solutions", industry: "Technology", products: ["Software", "AI Solutions", "Cloud Services"], logo: "TC", email: "contact@techcorp.com", phone: "+1-555-0101", website: "techcorp.com", address: "New York, NY", description: "Leading technology solutions provider specializing in AI-driven enterprise software." },
  { id: 2, name: "GreenEnergy Ltd", industry: "Energy", products: ["Solar Panels", "Wind Turbines", "Battery Storage"], logo: "GE", email: "info@greenenergy.com", phone: "+1-555-0202", website: "greenenergy.com", address: "San Francisco, CA", description: "Sustainable energy solutions for a greener tomorrow." },
  { id: 3, name: "FoodInc Global", industry: "F&B", products: ["Organic Foods", "Beverages", "Snacks"], logo: "FI", email: "biz@foodinc.com", phone: "+1-555-0505", website: "foodinc.com", address: "Chicago, IL", description: "Global food and beverage company offering premium organic products." },
  { id: 4, name: "MediCare Plus", industry: "Healthcare", products: ["Medical Devices", "Diagnostics", "Telemedicine"], logo: "MC", email: "info@medicare.com", phone: "+1-555-0606", website: "medicareplus.com", address: "Houston, TX", description: "Innovative healthcare solutions and medical devices." },
];

export default function VisitorExhibitors() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof exhibitors[0] | null>(null);
  const filtered = exhibitors.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.industry.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Exhibitor Directory</h1>
        <p className="page-subtitle">Browse exhibitors and their offerings</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search by name or industry..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((ex, i) => (
          <motion.div key={ex.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelected(ex)}>
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-lg font-bold text-primary font-display flex-shrink-0">
                    {ex.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold">{ex.name}</h3>
                    <Badge variant="secondary" className="text-xs mt-1">{ex.industry}</Badge>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {ex.products.map((p) => (
                        <span key={p} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-display">{selected?.name}</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-4 mt-2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-xl font-bold text-primary font-display">
                  {selected.logo}
                </div>
                <div>
                  <Badge>{selected.industry}</Badge>
                  <p className="text-sm text-muted-foreground mt-1">{selected.description}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground" />{selected.email}</p>
                <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" />{selected.phone}</p>
                <p className="flex items-center gap-2"><Globe className="w-4 h-4 text-muted-foreground" />{selected.website}</p>
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" />{selected.address}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Products & Services</p>
                <div className="flex flex-wrap gap-2">
                  {selected.products.map((p) => (
                    <Badge key={p} variant="secondary">{p}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
