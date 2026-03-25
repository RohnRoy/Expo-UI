import { QrCode, Download, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function VisitorQR() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">My QR Code</h1>
        <p className="page-subtitle">Use this QR code for event entry</p>
      </div>

      <div className="max-w-sm mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-56 h-56 mx-auto bg-card border-2 rounded-2xl flex items-center justify-center mb-6">
              <QrCode className="w-40 h-40 text-foreground" />
            </div>

            <h3 className="font-display font-bold text-lg">Food & Beverage Fair</h3>
            <p className="text-sm text-muted-foreground mt-1">Apr 5-7, 2026 · Grand Hall, Chicago</p>

            <div className="mt-4 p-3 rounded-lg bg-muted/50 border text-sm">
              <p className="text-muted-foreground">Registration ID</p>
              <p className="font-mono font-bold text-lg mt-1">VIS-FBF26-0042</p>
            </div>

            <div className="flex gap-2 mt-6">
              <Button className="flex-1 gap-2"><Download className="w-4 h-4" /> Download</Button>
              <Button variant="outline" className="flex-1 gap-2"><Share2 className="w-4 h-4" /> Share</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
