# Activity Browser Switcher

KWin script that automatically switches the default browser based on KDE Activity.

## Requirements

- KDE Plasma 6
- [dbus-app-launcher](https://github.com/DvdGiworkin99/dbus-app-launcher) for executing xdg-settings

## Installation

```bash
make install
```

## Configuration

1. System Settings → Window Management → KWin Scripts
2. Enable "Activity Browser Switcher"
3. Click the configure button
4. Enter Activity UUID and browser `.desktop` filename for each row

### Get Activity UUIDs

```bash
qdbus6 org.kde.ActivityManager /ActivityManager/Activities ListActivities
```

### Common Browser Desktop Files

- `google-chrome.desktop`
- `chromium.desktop`
- `firefox.desktop`
- `com.microsoft.Edge.desktop`

## Uninstall

```bash
make uninstall
```