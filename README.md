# WannaOS

WannaOS is a browser-based desktop operating system simulation built with plain HTML, CSS, and JavaScript. It runs either as a Chrome extension (new-tab override) or as a standalone static web demo.

**Live demo:** [wannaos.pages.dev](https://wannaos.pages.dev)  
**Direct desktop demo:** [wannaos.pages.dev/demo-live.html](https://wannaos.pages.dev/demo-live.html)

## Screenshots

<!-- Replace placeholders with actual screenshots stored in assets/ or docs/ -->

| Landing Page | Desktop Environment |
| --- | --- |
| `[Screenshot placeholder: index.html landing page]` | `[Screenshot placeholder: WannaOS desktop with taskbar and windows]` |

| Terminal & Commands | Boot / GRUB / BIOS Simulation |
| --- | --- |
| `[Screenshot placeholder: simulated terminal running neofetch]` | `[Screenshot placeholder: simulated boot screen, BSOD, or GRUB menu]` |

## Overview

WannaOS recreates selected desktop OS elements and system workflows inside a web browser. It is intended purely as an interactive simulation for exploration and entertainment.

It is **not** a real operating system, hypervisor, or replacement for Windows, Linux, or macOS. All kernel output, system diagnostics, package operations, and encryption-themed visuals are simulated in the browser and do not modify your computer's files or operating system.

## Features

- Desktop workspace with draggable, resizable multi-window management via WinBox (`core/winbox.bundle.min.js`).
- Taskbar, Start Menu, desktop icons, right-click context menu, system tray, and CRT/scanline overlay.
- Simulated boot screen, BSOD (`0x0000007B`), GNU GRUB recovery menu, and American 2022 BIOS setup screen.
- Interactive terminal with simulated commands (`neofetch`, `fastfetch`, `htop`, `sudo apt update`, `sudo kill`, kernel update output).
- Built-in simulated applications: WannaDecryptor 2.0, File Explorer, Notepad, Browser, and Python support via Pyodide.
- Dual-mode execution: Chrome extension (`newtab.html`) and standalone web demo (`demo-live.html`) using a `localStorage` compatibility shim (`demo-shim.js`).

## Desktop Environment

The desktop interface is managed by core scripts under `core/`:

- **Window management:** Handled through WinBox (`core/windows.js`, `core/winbox.min.css`, `core/winbox.bundle.min.js`).
- **Taskbar & Start Menu:** Pinned app launchers, active window tracking, notification area, system tray icons, and live clock (`core/taskbar.js`).
- **Desktop & context menu:** Icon layout and right-click shortcuts to WannaDecryptor, Explorer, and Terminal (`core/desktop.js`).
- **Virtual filesystem:** Client-side simulated file tree (`core/filesystem.js`).
- **Theming:** Retro dark/CRT styling and scanlines (`core/themes.css`).

## Terminal and Command Simulation

The Terminal app (`apps/terminal/terminal.js`) provides a simulated command-line interface.

Supported command workflows include:

- System information output (`neofetch`, `fastfetch`)
- Process monitor simulation (`htop`, `sudo kill`)
- Simulated package management and kernel update output (`sudo apt update`, kernel update simulation)

None of these commands execute against your host OS, install real packages, or modify system kernels.

## Boot Process and GRUB Simulation

Loading the desktop triggers a simulated startup sequence (`core/boot.js`):

- **Boot screen:** Progress bar, kernel initialization status text, and WannaOS branding.
- **BSOD simulation:** Mock stop error (`WANNACRY_KERNEL_PANIC_NOT_JUST_A_DRILL`, `STOP: 0x0000007B`) with a simulated memory dump counter.
- **GRUB & BIOS simulation:** Simulated GNU GRUB recovery menu and American 2022 BIOS setup interface.

## Applications

Applications live under `apps/`:

- **WannaDecryptor 2.0 (`apps/decryptor/`):** Visual ransomware-themed simulator window. No files are encrypted or decrypted.
- **File Explorer (`apps/explorer/`):** Interface for browsing the simulated virtual filesystem.
- **Notepad (`apps/notepad/`):** Basic text editor inside the simulated desktop.
- **Browser (`apps/browser/`):** In-desktop iframe browser UI. External site compatibility differs between extension and web demo modes (see [Technical Limitations](#technical-limitations)).
- **Python / Pyodide (`apps/pyodide/`):** Bundled Pyodide assets for in-browser Python execution.
- **Suite helper (`apps/wanna_suite.js`):** Shared application integration code.

## Browser Demo

The repository separates the project overview from the live desktop simulation:

- `index.html`: Standalone landing page with project overview, feature breakdown, architecture summary, and FAQ.
- `demo-live.html`: Runs the full WannaOS desktop simulation directly in a standard browser tab.
- `demo-shim.js`: Loaded before core scripts in demo mode. Detects when `chrome.runtime.id` is unavailable and maps `chrome.storage.local.get` / `set` calls to `localStorage` under the `wannaos_` prefix.

Both `demo-live.html` and the Chrome extension share the same `core/`, `apps/`, and `assets/` directories.

## Browser Extension

WannaOS can also be loaded as an unpacked Chrome/Chromium extension:

1. Clone or download this repository.
2. Open `chrome://extensions/` (or `brave://extensions/`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the repository root folder (containing `manifest.json`, `newtab.html`, and `rules.json`).
5. Open a new tab to launch WannaOS.

## Project Structure

```text
wannaos/
├── index.html          # Static landing page
├── demo-live.html      # Standalone browser demo entry point
├── demo-shim.js        # chrome.storage.local -> localStorage shim for web demo
├── newtab.html         # Chrome extension new-tab entry point
├── manifest.json       # Chrome extension manifest
├── rules.json          # declarativeNetRequest rules for extension mode
├── core/               # Window manager, desktop, taskbar, filesystem, boot, themes
├── apps/               # Built-in apps (terminal, explorer, notepad, browser, decryptor, pyodide)
└── assets/             # Static icons and media assets
```

## Running Locally

No build tools, package managers, or bundlers are required. Serve the directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open:

- Landing page: `http://localhost:8080/`
- Desktop demo: `http://localhost:8080/demo-live.html`

## Technical Limitations

- **External iframe blocking in web demo mode:** Many sites (including DuckDuckGo and Google) send `X-Frame-Options` or `Content-Security-Policy: frame-ancestors` headers that block embedding inside an `<iframe>`. In Chrome extension mode, `rules.json` handles header modification via `declarativeNetRequest`. In the standalone web demo (`demo-live.html`), browser security prevents bypassing these headers client-side, so those sites refuse to connect inside the simulated Browser app.
- **No host OS access:** The simulation cannot access your real filesystem, hardware, or operating system processes.
- **Local persistence only:** State stored via `demo-shim.js` is saved in the browser's `localStorage` and cleared if site data is removed.

## Disclaimer

WannaOS is an educational and entertainment simulation inspired by the WannaCry aesthetic. It is **not** malware, does not contain ransomware functionality, and does not encrypt, modify, or exfiltrate real files.

## License

No license file is currently included in this repository. Add a `LICENSE` file if you intend to specify reuse and redistribution terms.
