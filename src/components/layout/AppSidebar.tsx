import {
  Building2, Calendar, Users, Store, LayoutDashboard,
  QrCode, ClipboardList, ScanLine, Eye, ChevronDown,
  Shield, UserCheck, MapPin
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useRole, UserRole } from "@/contexts/RoleContext";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const adminItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Venues", url: "/admin/venues", icon: Building2 },
  { title: "Events", url: "/admin/events", icon: Calendar },
  { title: "Exhibitors", url: "/admin/exhibitors", icon: Store },
  { title: "Users", url: "/admin/users", icon: Users },
];

const exhibitorItems = [
  { title: "Dashboard", url: "/exhibitor", icon: LayoutDashboard },
  { title: "Events", url: "/exhibitor/events", icon: Calendar },
  { title: "Leads", url: "/exhibitor/leads", icon: ClipboardList },
  { title: "QR Scanner", url: "/exhibitor/scanner", icon: ScanLine },
];

const visitorItems = [
  { title: "Events", url: "/visitor", icon: Calendar },
  { title: "My QR Code", url: "/visitor/qr", icon: QrCode },
  { title: "Exhibitors", url: "/visitor/exhibitors", icon: Store },
];

const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  exhibitor: "Exhibitor",
  visitor: "Visitor",
};

const roleIcons: Record<UserRole, React.ElementType> = {
  admin: Shield,
  exhibitor: UserCheck,
  visitor: Eye,
};

export function AppSidebar() {
  const { role, setRole } = useRole();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  const items = role === "admin" ? adminItems : role === "exhibitor" ? exhibitorItems : visitorItems;
  const RoleIcon = roleIcons[role];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <div>
              <h2 className="font-display text-sm font-bold text-sidebar-foreground">EventHub</h2>
              <p className="text-[10px] text-sidebar-muted">Management System</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-muted text-[10px] uppercase tracking-wider mb-1">
            {!collapsed && "Navigation"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/admin" || item.url === "/exhibitor" || item.url === "/visitor"}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-foreground font-medium"
                    >
                      <item.icon className="w-4 h-4 flex-shrink-0" />
                      {!collapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-sidebar-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors">
              <div className="w-8 h-8 rounded-full bg-sidebar-primary/20 flex items-center justify-center flex-shrink-0">
                <RoleIcon className="w-4 h-4 text-sidebar-primary" />
              </div>
              {!collapsed && (
                <>
                  <div className="flex-1 text-left">
                    <p className="text-xs font-medium text-sidebar-foreground">{roleLabels[role]}</p>
                    <p className="text-[10px] text-sidebar-muted">Switch role</p>
                  </div>
                  <ChevronDown className="w-3 h-3 text-sidebar-muted" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-48">
            {(Object.keys(roleLabels) as UserRole[]).map((r) => {
              const Icon = roleIcons[r];
              return (
                <DropdownMenuItem key={r} onClick={() => setRole(r)} className="gap-2">
                  <Icon className="w-4 h-4" />
                  {roleLabels[r]} Portal
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
