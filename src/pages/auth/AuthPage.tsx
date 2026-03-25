import { useState } from "react";
import { Mail, Lock, User, Building2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRole, UserRole } from "@/contexts/RoleContext";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const { role, setRole } = useRole();
  const navigate = useNavigate();

  const handleLogin = (r: UserRole) => {
    setRole(r);
    navigate(r === "admin" ? "/admin" : r === "exhibitor" ? "/exhibitor" : "/visitor");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold">EventHub</h1>
          <p className="text-sm text-muted-foreground mt-1">Event Management System</p>
        </div>

        <Card>
          <CardContent className="p-6">
            <Tabs defaultValue="login">
              <TabsList className="w-full mb-6">
                <TabsTrigger value="login" className="flex-1">Login</TabsTrigger>
                <TabsTrigger value="register" className="flex-1">Register</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <div><Label>Email</Label><Input type="email" placeholder="you@email.com" /></div>
                <div><Label>Password</Label><Input type="password" placeholder="••••••••" /></div>
                <p className="text-xs text-muted-foreground">Demo: Click any role below to enter</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["admin", "exhibitor", "visitor"] as UserRole[]).map((r) => (
                    <Button key={r} variant="outline" size="sm" onClick={() => handleLogin(r)} className="gap-1 capitalize">
                      {r} <ArrowRight className="w-3 h-3" />
                    </Button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="register" className="space-y-4">
                <div><Label>Full Name</Label><Input placeholder="John Doe" /></div>
                <div><Label>Email</Label><Input type="email" placeholder="you@email.com" /></div>
                <div><Label>Password</Label><Input type="password" placeholder="••••••••" /></div>
                <div><Label>Confirm Password</Label><Input type="password" placeholder="••••••••" /></div>
                <Button className="w-full">Create Account</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
