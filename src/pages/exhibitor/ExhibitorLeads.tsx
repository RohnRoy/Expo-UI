import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockLeads = [
  { id: 1, name: "Alice Johnson", email: "alice@gmail.com", phone: "+1-555-1001", company: "InnoTech", event: "Tech Expo 2026", date: "Mar 28, 2026" },
  { id: 2, name: "Bob Williams", email: "bob@yahoo.com", phone: "+1-555-1002", company: "DataCorp", event: "Tech Expo 2026", date: "Mar 28, 2026" },
  { id: 3, name: "Carol Davis", email: "carol@outlook.com", phone: "+1-555-1003", company: "DesignHub", event: "Tech Expo 2026", date: "Mar 29, 2026" },
  { id: 4, name: "David Lee", email: "david@gmail.com", phone: "+1-555-1004", company: "MedPlus", event: "Health Conference", date: "Apr 20, 2026" },
  { id: 5, name: "Eva Martinez", email: "eva@corp.com", phone: "+1-555-1005", company: "FoodWorld", event: "Food & Bev Fair", date: "Apr 5, 2026" },
];

export default function ExhibitorLeads() {
  const [search, setSearch] = useState("");
  const filtered = mockLeads.filter((l) => l.name.toLowerCase().includes(search.toLowerCase()) || l.company.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Captured Leads</h1>
          <p className="page-subtitle">{mockLeads.length} leads collected from QR scans</p>
        </div>
        <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Export CSV</Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search leads..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select>
          <SelectTrigger className="w-48"><SelectValue placeholder="Filter by event" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="tech">Tech Expo 2026</SelectItem>
            <SelectItem value="health">Health Conference</SelectItem>
            <SelectItem value="food">Food & Bev Fair</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  {["Name", "Email", "Phone", "Company", "Event", "Date"].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-muted-foreground font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{lead.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{lead.email}</td>
                    <td className="py-3 px-4 text-muted-foreground">{lead.phone}</td>
                    <td className="py-3 px-4">{lead.company}</td>
                    <td className="py-3 px-4 text-muted-foreground">{lead.event}</td>
                    <td className="py-3 px-4 text-muted-foreground">{lead.date}</td>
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
