# MMM-Brightness

A [MagicMirror²](https://magicmirror.builders/) module that automatically adjusts display brightness on a schedule using `xrandr`. Designed for Raspberry Pi setups to dim the screen at night and restore full brightness in the morning.

![MagicMirror Module](https://img.shields.io/badge/MagicMirror²-Module-blue)

## Features

- Scheduled display dimming via `xrandr`
- Auto-detects the display output (HDMI-1, HDMI-2, etc.)
- Only runs `xrandr` on state transitions, not every check cycle
- No visible UI — runs entirely in the background
- Configurable dim/full brightness levels and schedule

## Installation

1. Navigate to your MagicMirror modules directory:
   ```bash
   cd ~/MagicMirror/modules
   ```

2. Clone this repository:
   ```bash
   git clone https://github.com/oriyaakov/MMM-Brightness.git
   ```

3. No `npm install` needed — the module uses only built-in Node.js modules.

## Configuration

Add the module to your `config/config.js`. No `position` is needed since the module has no visible UI:

```js
{
    module: "MMM-Brightness",
    config: {
        dimBrightness: 0.75,
        fullBrightness: 1.0,
        dimStartHour: 0,
        dimEndHour: 6
    }
}
```

### Options

| Option | Description | Default |
|--------|-------------|---------|
| `dimBrightness` | Brightness level during dim period (0.0–1.0) | `0.75` |
| `fullBrightness` | Brightness level during full period (0.0–1.0) | `1.0` |
| `dimStartHour` | Hour to start dimming (0–23) | `0` (midnight) |
| `dimEndHour` | Hour to restore full brightness (0–23) | `6` (6 AM) |
| `checkInterval` | How often to check the time in milliseconds | `60000` (1 min) |

### Examples

**Dim to 50% from 11 PM to 7 AM:**
```js
{
    module: "MMM-Brightness",
    config: {
        dimBrightness: 0.5,
        dimStartHour: 23,
        dimEndHour: 7
    }
}
```

**Very dim at night (25%):**
```js
{
    module: "MMM-Brightness",
    config: {
        dimBrightness: 0.25,
        dimStartHour: 0,
        dimEndHour: 6
    }
}
```

## Requirements

- Linux with `xrandr` available (standard on Raspberry Pi OS with desktop)
- `DISPLAY=:0` must be accessible (default for MagicMirror running on the Pi's display)

## How It Works

1. On startup, the module detects the connected display output using `xrandr --query`
2. Every 60 seconds (configurable), it checks the current hour
3. If the hour falls within the dim window, it sets brightness to `dimBrightness`
4. Otherwise, it sets brightness to `fullBrightness`
5. The `xrandr` command only runs when the state actually changes (dim ↔ full), not on every check

## License

MIT
