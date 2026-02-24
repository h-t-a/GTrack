"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield, MessageSquare, MapPin, Power, Send, LoaderCircle, AlertTriangle, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SECRET_CODE = "#GHOST-LOCATE";

const FakePowerOffOverlay = ({ isVisible, onClose }: { isVisible: boolean; onClose: () => void }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center text-muted-foreground/50 flex-col animate-in fade-in-50">
      <p className="font-code text-sm animate-pulse">Powering off...</p>
      <p className="mt-4 text-xs font-mono">(Press 'Esc' to cancel)</p>
    </div>
  );
};


export default function GhostTrackDashboard() {
  const [triggerInput, setTriggerInput] = useState("");
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();

  const handleTriggerLocation = () => {
    if (triggerInput !== SECRET_CODE) {
      toast({
        variant: "destructive",
        title: "Invalid Secret Code",
        description: `The secret code must be "${SECRET_CODE}".`,
      });
      return;
    }

    setIsLocating(true);
    setLocation(null);
    setLocationError(null);
    setShowResult(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(position.coords);
        setIsLocating(false);
        toast({
          title: "Location Acquired",
          description: "Device location has been successfully retrieved.",
        });
      },
      (error) => {
        let errorMessage = "An unknown error occurred.";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please grant permission in your browser settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable. Could not get GPS signal.";
            break;
          case error.TIMEOUT:
            errorMessage = "The request to get user location timed out.";
            break;
        }
        setLocationError(errorMessage);
        setIsLocating(false);
        toast({
          variant: "destructive",
          title: "Location Error",
          description: errorMessage,
        });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };
  
  const handlePowerOff = () => {
    setIsOverlayVisible(true);
    toast({
        title: "Anti-Theft Activated",
        description: "Fake power-off screen is now active.",
    });
  };
  
  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to Clipboard",
      description: text,
    });
  };

  const googleMapsUrl = location
    ? `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`
    : "";

  return (
    <>
      <FakePowerOffOverlay isVisible={isOverlayVisible} onClose={() => setIsOverlayVisible(false)} />
      <div className="w-full max-w-4xl mx-auto p-4 md:p-6 grid gap-8 md:grid-cols-2">
        <div className="space-y-8">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="text-primary" />
                SMS Trigger
              </CardTitle>
              <CardDescription>
                Simulate sending an SMS with a secret code to trigger device location.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="secret-code">Secret Code</Label>
                <Input
                  id="secret-code"
                  placeholder="#GHOST-LOCATE"
                  value={triggerInput}
                  onChange={(e) => setTriggerInput(e.target.value)}
                  className="font-code text-base"
                />
              </div>
              <Button onClick={handleTriggerLocation} disabled={isLocating} className="w-full">
                {isLocating ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  <Send />
                )}
                <span className="ml-2">Trigger Locate</span>
              </Button>
            </CardContent>
          </Card>

           <Card className="md:col-span-1">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                  <Power className="text-destructive" />
                  Device Control
                  </CardTitle>
                  <CardDescription>
                  Simulate device actions and anti-theft measures.
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <Button variant="destructive" onClick={handlePowerOff} className="w-full">
                  <Power /> <span className="ml-2">Initiate Fake Power Off</span>
                  </Button>
              </CardContent>
          </Card>
        </div>

        <div className="min-h-[250px]">
            {showResult && (
                <Card className="h-full animate-in fade-in-50 zoom-in-95">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                        <MapPin className="text-accent" />
                        Location Reply
                        </CardTitle>
                        <CardDescription>
                        This is the information sent back to the requester.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLocating && (
                        <div className="flex items-center justify-center p-8 flex-col gap-4 text-muted-foreground">
                            <LoaderCircle className="animate-spin h-8 w-8" />
                            <p>Activating hardware... acquiring GPS lock...</p>
                        </div>
                        )}
                        {location && (
                        <Alert>
                            <AlertTitle className="flex items-center gap-2">Location Acquired</AlertTitle>
                            <AlertDescription className="mt-2 space-y-2 font-code text-sm">
                                <p>Lat: {location.latitude.toFixed(6)}</p>
                                <p>Lon: {location.longitude.toFixed(6)}</p>
                                <p>Accuracy: {location.accuracy.toFixed(1)}m</p>
                                <div className="flex items-center gap-2 pt-4">
                                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex-grow">
                                    <Button variant="outline" size="sm" className="w-full">
                                        Open in Google Maps
                                    </Button>
                                </a>
                                <Button variant="ghost" size="icon" onClick={() => handleCopyToClipboard(googleMapsUrl)}>
                                    <Copy className="h-4 w-4"/>
                                </Button>
                                </div>
                            </AlertDescription>
                        </Alert>
                        )}
                        {locationError && (
                        <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>GPS Failed</AlertTitle>
                            <AlertDescription className="mt-2">
                            {locationError}
                            <p className="mt-2 font-code text-xs">Fallback: Using Cell Tower ID (Simulated). </p>
                            </AlertDescription>
                        </Alert>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </>
  );
}