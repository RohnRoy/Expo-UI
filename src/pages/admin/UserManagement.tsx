import { useState } from "react";
import { Users, Plus, Search, Shield, Eye, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const mockUsers = [
  { id: 1, name: "Robert Manager", email: "robert@eventhub.com", role: "Manager", event: "Tech Expo 2026", status: "Active" },
  { id: 2, name: "Lisa Security", email: "lisa@eventhub.com", role: "Security", event: "Tech Expo 2026", status: "Active" },
  { id: 3, name: "Tom Coordinator", email: "tom@eventhub.com", role: "Coordinator", event: "Food Fair", status: "Active" },
  { id: 4, name: "Amy Support", email: "amy@eventhub.com", role: "Support Staff", event: "Auto Show", status: "Inactive" },
  { id: 5, name: "Chris Guard", email: "chris@eventhub.com", role: "Security", event: "Health Conf", status: "Active" },
];

const roles = ["Manager", "Coordinator", "Security", "Support Staff", "Registration Desk"];

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const filtered = mockUsers.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Manage event staff and role assignments</p>
        </div>
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-2" /> Add User</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle className="font-display">Add New User</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Full Name</Label><Input placeholder="John Doe" /></div>
                <div><Label>Email</Label><Input type="email" placeholder="john@eventhub.com" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Role</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                    <SelectContent>{roles.map((r) => <SelectItem key={r} value={r.toLowerCase()}>{r}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Assign to Event</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select event" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech">Tech Expo 2026</SelectItem>
                      <SelectItem value="food">Food Fair</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full" onClick={() => setShowForm(false)}>Create User</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search users..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              {["Name", "Role", "Assigned Event", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left py-3 px-3 text-muted-foreground font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => (
              <motion.tr key={user.id} className="border-b last:border-0 hover:bg-muted/50"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                <td className="py-3 px-3">
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </td>
                <td className="py-3 px-3"><Badge variant="secondary">{user.role}</Badge></td>
                <td className="py-3 px-3 text-muted-foreground">{user.event}</td>
                <td className="py-3 px-3">
                  <span className={`status-badge ${user.status === "Active" ? "status-active" : "status-inactive"}`}>{user.status}</span>
                </td>
                <td className="py-3 px-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7"><Edit className="w-3 h-3" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="w-3 h-3" /></Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
