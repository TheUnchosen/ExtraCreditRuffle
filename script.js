window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
    // Merge with any existing config, such as the user's extension config. Options you set below will have priority.
    ...window.RufflePlayer.config,

    // Options affecting the whole page
    "publicPath": undefined,
    "polyfills": true,

    // Options affecting files only
    "allowScriptAccess": false, // Polyfill elements have a different default value, see the allowScriptAccess section
    "autoplay": "auto",
    "unmuteOverlay": "visible",
    "backgroundColor": null,
    "wmode": "window",
    "letterbox": "fullscreen",
    "warnOnUnsupportedContent": true,
    "contextMenu": "on",
    "showSwfDownload": false,
    "upgradeToHttps": window.location.protocol === "https:",
    "maxExecutionDuration": 15,
    "logLevel": "error",
    "base": null,
    "menu": true,
    "salign": "",
    "forceAlign": false,
    "scale": "showAll",
    "forceScale": false,
    "frameRate": null,
    "quality": "low",
    "splashScreen": true,
    "preferredRenderer": null,
    "openUrlMode": "allow",
    "allowNetworking": "all",
    "favorFlash": true,
    "playerVersion": 32,
    "socketProxy": [],
    "fontSources": [],
    "defaultFonts": {},
    "credentialAllowList": [],
    "playerRuntime": "flashPlayer",
    "allowFullscreen": true,
    "fullScreenAspectRatio": "",
    "backgroundExecutionMode": "none",
    "bfcacheBehavior": "restore-and-inform",
};
    const ruffle = window.RufflePlayer.newest();
    const player = ruffle.createPlayer();
    const container = document.getElementById("container");

  window.addEventListener("DOMContentLoaded", () => {
        container.appendChild(player);
        player.ruffle().load("fancyPants.swf").then(() => {
            console.info("Ruffle successfully loaded the file");
        }).catch((e) => {
            console.error(`Ruffle failed to load the file: ${e}`);
        });
    });

    player.addEventListener('loadedmetadata', () => {
        console.info(player.ruffle().metadata.width);
        console.info(player.ruffle().metadata.height);
        console.info(player.ruffle().metadata.frameRate);
        console.info(player.ruffle().metadata.swfVersion);
        console.info(player.ruffle().metadata.isActionScript3);
    })

    
