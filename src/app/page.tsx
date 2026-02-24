import GhostTrackDashboard from '@/components/ghost-track-dashboard';
import { Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="w-full p-4 border-b border-border/50 shadow-md bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="container mx-auto flex items-center gap-3">
          <Shield className="text-primary h-7 w-7" />
          <h1 className="text-2xl font-headline font-bold tracking-tight">
            GhostTrack
          </h1>
        </div>
      </header>

      <main className="flex-grow w-full container mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Device Recovery Simulation</h2>
          <p className="mt-3 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            A web-based simulation of an offline, SMS-triggered device recovery system.
          </p>
        </div>
        <GhostTrackDashboard />
      </main>

      <footer className="w-full p-4 mt-12 text-center text-xs text-muted-foreground border-t border-border/50">
        <p>This is a simulation for demonstration purposes only. The application does not interact with your device's SMS or telephony services.</p>
        <p className="mt-1">&copy; {new Date().getFullYear()} GhostTrack Simulation. All rights reserved.</p>
      </footer>
    </div>
  );
}
