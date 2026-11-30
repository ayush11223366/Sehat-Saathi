# Mobile development

1. Install Node.js 22.13 or newer and run `npm ci` from this project folder.
2. Check the root `.env` and run `npm run dev`.
3. Connect your phone and computer to the same network.
4. Open the HTTPS **Network** address printed by Vite on your phone, normally `https://YOUR-COMPUTER-IP:3000/`.
5. Accept the local development certificate if prompted. Use `/doctor/` for the provider portal.

The Vite server listens on all network interfaces. Allow port 3000 through your computer's firewall if needed. Camera, microphone and location features require a browser that permits those features on the chosen HTTPS origin. Some mobile browsers require a trusted certificate; accepting a self-signed certificate may not be enough for every feature.

For a trusted HTTPS development tunnel, point your tunnel service at the Vite HTTPS origin, for example `ngrok http https://localhost:3000`. Use the tunnel URL for both the patient app and `/doctor/`; AI requests use the same origin. If Vite rejects a tunnel hostname, add that exact hostname to `server.allowedHosts` in `vite.config.js`.

See `README.md` for environment settings, project structure, build commands and the private AI endpoint.
