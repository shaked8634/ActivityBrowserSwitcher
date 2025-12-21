function loadMapping() {
    const mapping = {};
    for (let i = 1; i <= 4; i++) {
        const activityId = readConfig(`ActivityId${i}`, "");
        const browser = readConfig(`Browser${i}`, "");
        if (activityId && browser) {
            mapping[activityId] = browser;
        }
    }
    return mapping;
}

function updateBrowser(activityId) {
    const mapping = loadMapping();
    const browser = mapping[activityId];
    
    if (!browser) {
        console.info("ActivityBrowserSwitcher: No mapping for activity: " + activityId);
        return;
    }

    console.info("ActivityBrowserSwitcher: Switching to browser: " + browser + " for activity: " + activityId);

    callDBus(
        'nl.dvdgiessen.dbusapplauncher',
        '/nl/dvdgiessen/DBusAppLauncher',
        'nl.dvdgiessen.dbusapplauncher.Exec',
        'Cmd',
        `xdg-settings set default-web-browser ${browser}`
    );
}

workspace.currentActivityChanged.connect(updateBrowser);

console.info("ActivityBrowserSwitcher: Script loaded");
updateBrowser(workspace.currentActivity);
