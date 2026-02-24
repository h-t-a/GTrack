# **App Name**: GhostTrack

## Core Features:

- SMS Listener: Intercepts SMS messages in the background, looking for a specific secret code to trigger device location retrieval.
- GPS Activation: Wakes up the device's location services to get precise GPS coordinates when the SMS trigger is received.
- Cell Tower ID Backup: If GPS is unavailable, uses the TelephonyManager to extract the current Cell Tower ID as a fallback location method.
- Silent SMS Reply: Silently sends an SMS back to the requester containing a formatted Google Maps link with the coordinates or Cell ID.
- Fake Power Off Overlay: Creates a system overlay that triggers a fake black screen if the user attempts to power down the device, keeping the device on for tracking.

## Style Guidelines:

- Primary color: Deep blue (#1A237E), providing a sense of security and covertness.
- Background color: Very dark gray (#212121), almost black, to maintain a stealthy, hidden feel. Lightness is around 13%.
- Accent color: Electric purple (#8E24AA), for a contrasting alert/trigger color, analogous to the primary hue but distinct in brightness and saturation.
- Body and headline font: 'Inter', a sans-serif font, for clear and modern readability in all text elements.
- Simple, monochrome icons focused on location, messaging, and security.
- Clean, minimal layout that prioritizes function. UI elements should only appear during interaction (e.g., settings).
- Subtle animations for confirmations (e.g., location sent) to provide feedback without drawing attention.