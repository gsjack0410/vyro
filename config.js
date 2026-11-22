// ===== VYRO website settings - edit these when you release a new version =====
window.VYRO = {
  version: "0.4.3",
  releaseDate: "22 Nov 2026",
  size: "66 MB",
  notes: "Stability fixes: Vyro no longer changes Wi-Fi power settings during a game (could drop the connection) and no longer pauses Office's background helper (could cause 'unable to start correctly' errors). New memory check warns when Windows' page file is turned off, a common cause of whole-PC crashes, and explains screen-drawing (dwm.exe) and Riot/Vanguard crashes with fix steps. Vyro now asks less often about running games and never touches Riot or Vanguard.",

  // Paste the public link to Vyro-Setup.exe here (for example a GitHub release link).
  // While it is empty, every download button shows "Download coming soon" and does nothing.
  downloadUrl: "https://github.com/gsjack0410/vyro/releases/latest/download/Vyro-Setup.exe"
};
