# Listening status

The profile artwork is plain animated SVG with light and dark variants. Nothing requires JavaScript in GitHub's renderer.

The listening panel is an opt-in public feed hosted on the `listening-status` branch. It starts in the offline state. The separate branch keeps frequent listening updates out of the main profile's history.

From a local clone with Node.js 22, `playerctl` and an authenticated GitHub CLI:

```bash
node profile/publish.mjs --once
node profile/publish.mjs --watch
node profile/publish.mjs --off
```

Valen and the Spotify desktop client are read using MPRIS. While watching, updates are sent only when track or playback state changes, checked every 20 seconds. `--off` disables public activity and resets the panel. The updater does not start automatically.

Spotify playback on another device is not connected by this implementation. It would require a separately authorised Spotify Web API integration.

The status branch's GitHub Actions workflow converts `profile/now.json` into the two listening SVGs. GitHub may cache images, so the profile isn't guaranteed to refresh the moment a song changes.
