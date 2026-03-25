import { ScanLine, Camera } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QRScanner() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">QR Scanner</h1>
        <p className="page-subtitle">Scan visitor QR codes to capture leads</p>
      </div>

      <div className="max-w-md mx-auto">
        <Card>
          <CardContent className="p-8">
            <div className="aspect-square rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 flex flex-col items-center justify-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Camera className="w-10 h-10 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-display font-semibold">Camera Preview</p>
                <p className="text-sm text-muted-foreground mt-1">Point your camera at a visitor's QR code</p>
              </div>
            </div>

            <Button className="w-full gap-2" size="lg">
              <ScanLine className="w-5 h-5" />
              Start Scanning
            </Button>

            <div className="mt-6 p-4 rounded-lg bg-muted/50 border">
              <p className="text-sm font-medium mb-2">Last Scanned</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>No scans yet. Start scanning to capture visitor leads.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
