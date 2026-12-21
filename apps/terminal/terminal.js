/**
 * WannaOS — Terminal App
 */

window.WannaTerminal = (() => {

  const SEARCH_ENGINES = {
    d: 'https://duckduckgo.com/?q=',
    g: 'https://www.google.com/search?q='
  };

  const DEFAULT_ENGINE = 'd';

  const BANNER = [
    '  __        __         _  ___  ____',
    '  \\ \\      / /_ _ _ _| |/ _ \\/ ___|',
    "   \\ \\ /\\ / / _` | '_| | | | \\___ \\",
    '    \\ V  V / (_| | | | | |_| |___) |',
    '     \\_/\\_/ \\__,_|_| |_|\\___/|____/',
    '',
    '  WannaOS Terminal v2.0 — Type "help" for commands',
    '  Search:',
    '    d hello   → DuckDuckGo',
    '    g hello   → Google',
    '',
  ];

  const COMMANDS = {

    help() {
      return [
        { t: 'info', v: 'Commands:' },
        { t: 'out', v: 'help' },
        { t: 'out', v: 'cls' },
        { t: 'out', v: 'exit' },
        { t: 'out', v: 'd [query]  → DuckDuckGo search' },
        { t: 'out', v: 'g [query]  → Google search' },
      ];
    },

    cls() {
      return '__CLEAR__';
    },

    exit() {
      return '__EXIT__';
    }

  };

  function openBrowser(url) {

    try {
      const u = new URL(url);
      const host = u.hostname.toLowerCase();
      // Fallback youtube.com / www / m / youtu.be -> youtube-bvq.pages.dev (chừa music.youtube.com)
      if (host !== 'music.youtube.com' && (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com' || host === 'youtu.be')) {
        url = 'https://2001-470-ffe5-20ff-be24-11ff-fe5f-2ee5.sslip.io' + u.pathname + u.search + u.hash;
      }
    } catch (_) {}

    if (!window.WannaBrowser) {
      alert('Browser app not loaded.');
      return;
    }

    WannaBrowser.open(url);
  }

  function open() {

    let history = [];
    let histIdx = -1;

    const el = document.createElement('div');

    el.className = 'app-terminal';

    el.innerHTML = `
      <div class="term-output" id="termOut"></div>

      <div class="term-input-row">
        <span class="term-prompt">C:\\></span>
        <input
          class="term-input"
          id="termIn"
          autocomplete="off"
          spellcheck="false"
        >
      </div>
    `;

    WannaWM.open({
      id: 'terminal',
      title: '💻 WannaOS Terminal',
      icon: '💻',
      width: 700,
      height: 460,
      mount: el,
    });

    const out = el.querySelector('#termOut');
    const input = el.querySelector('#termIn');

    function printRaw(text, cls = 'out') {

      const div = document.createElement('div');

      div.className = `term-line ${cls}`;

      div.textContent = text;

      out.appendChild(div);

      out.scrollTop = out.scrollHeight;
    }

    function print(lines) {

      if (!Array.isArray(lines)) return;

      lines.forEach(l => {
        printRaw(l.v, l.t);
      });
    }

    BANNER.forEach(line => {
      printRaw(line, 'out');
    });

    input.addEventListener('keydown', (e) => {

      if (e.key === 'Enter') {

        const raw = input.value.trim();

        if (!raw) return;

        printRaw(`C:\\> ${raw}`, 'cmd');

        history.unshift(raw);

        histIdx = -1;

        input.value = '';

        const lower = raw.toLowerCase();

        // =========================
        // d query
        // =========================

        if (lower.startsWith('d ')) {

          const query = raw.slice(2).trim();

          const url =
            SEARCH_ENGINES.d +
            encodeURIComponent(query);

          printRaw(`Opening DuckDuckGo: ${query}`, 'info');

          openBrowser(url);

          return;
        }

        // =========================
        // g query
        // =========================

        if (lower.startsWith('g ')) {

          const query = raw.slice(2).trim();

          const url =
            SEARCH_ENGINES.g +
            encodeURIComponent(query);

          printRaw(`Opening Google: ${query}`, 'info');

          openBrowser(url);

          return;
        }

        // =========================
        // direct url
        // =========================

        if (
          raw.startsWith('http://') ||
          raw.startsWith('https://') ||
          raw.includes('.com') ||
          raw.includes('.org')
        ) {

          let url = raw;

          if (!url.startsWith('http')) {
            url = 'https://' + url;
          }

          printRaw(`Opening ${url}`, 'info');

          openBrowser(url);

          return;
        }

        // =========================
        // default search
        // =========================
        // =========================
        // WannaOS fake apt / install (50 packages)
        // =========================

        const FAKE_PKGS = {
          neofetch: { ver: '7.1.0-4', size: '124 kB', desc: 'Shows Linux System Information with Distribution Logo' },
          fastfetch: { ver: '2.28.0', size: '1.4 MB', desc: 'Like neofetch, but much faster because written mostly in C' },
          htop: { ver: '3.3.0-4', size: '172 kB', desc: 'Interactive processes viewer' },
          btop: { ver: '1.3.2-1', size: '518 kB', desc: 'Modern and colorful command line resource monitor' },
          vim: { ver: '9.1.0016', size: '1.8 MB', desc: 'Vi IMproved - enhanced vi editor' },
          neovim: { ver: '0.10.2', size: '2.6 MB', desc: 'Heavily refactored vim fork' },
          nano: { ver: '7.2-2', size: '281 kB', desc: 'Small, friendly text editor inspired by Pico' },
          git: { ver: '2.45.2', size: '4.1 MB', desc: 'Fast, scalable, distributed revision control system' },
          curl: { ver: '8.9.1', size: '234 kB', desc: 'Command line tool for transferring data with URL syntax' },
          wget: { ver: '1.24.5', size: '312 kB', desc: 'Retrieves files from the web' },
          tmux: { ver: '3.4-1', size: '480 kB', desc: 'Terminal multiplexer' },
          zsh: { ver: '5.9-6', size: '890 kB', desc: 'Shell with lots of features' },
          fish: { ver: '3.7.1', size: '3.2 MB', desc: 'Friendly interactive shell' },
          python3: { ver: '3.12.6', size: '5.4 MB', desc: 'Interactive high-level object-oriented language' },
          pip: { ver: '24.2', size: '1.6 MB', desc: 'Python package installer' },
          nodejs: { ver: '20.17.0', size: '14.2 MB', desc: 'Evented I/O for V8 javascript' },
          npm: { ver: '10.8.2', size: '2.9 MB', desc: 'Package manager for Node.js' },
          rustc: { ver: '1.81.0', size: '68.4 MB', desc: 'Systems programming language compiler' },
          cargo: { ver: '1.81.0', size: '6.1 MB', desc: 'Rust package manager' },
          gcc: { ver: '14.2.0', size: '21.3 MB', desc: 'GNU C compiler' },
          gpp: { ver: '14.2.0', size: '18.7 MB', desc: 'GNU C++ compiler' },
          clang: { ver: '18.1.8', size: '34.5 MB', desc: 'C, C++ and Objective-C compiler' },
          cmake: { ver: '3.30.2', size: '9.8 MB', desc: 'Cross-platform, open-source make system' },
          ninja: { ver: '1.12.1', size: '145 kB', desc: 'Small build system closest in spirit to Make' },
          docker: { ver: '27.2.0', size: '28.6 MB', desc: 'Linux container runtime' },
          podman: { ver: '5.2.0', size: '22.4 MB', desc: 'Tool for managing OCI containers and pods' },
          nmap: { ver: '7.95', size: '5.8 MB', desc: 'Network Mapper' },
          wireshark: { ver: '4.2.6', size: '19.2 MB', desc: 'Network traffic analyzer' },
          tcpdump: { ver: '4.99.4', size: '462 kB', desc: 'Command-line network traffic analyzer' },
          netcat: { ver: '1.226', size: '84 kB', desc: 'TCP/IP swiss army knife' },
          openssh: { ver: '9.8p1', size: '1.1 MB', desc: 'Secure shell (SSH) client and server' },
          ufw: { ver: '0.36.2', size: '168 kB', desc: 'Program for managing a netfilter firewall' },
          fail2ban: { ver: '1.1.0', size: '412 kB', desc: 'Ban hosts that cause multiple authentication errors' },
          nginx: { ver: '1.26.2', size: '642 kB', desc: 'Small, powerful, scalable web/proxy server' },
          apache2: { ver: '2.4.62', size: '1.5 MB', desc: 'Apache HTTP Server' },
          sqlite3: { ver: '3.46.1', size: '785 kB', desc: 'Command line interface for SQLite 3' },
          postgresql: { ver: '16.4', size: '15.8 MB', desc: 'Object-relational SQL database' },
          redis: { ver: '7.4.0', size: '1.3 MB', desc: 'Persistent key-value database' },
          ffmpeg: { ver: '7.0.2', size: '12.4 MB', desc: 'Tools for transcoding, streaming and playing media' },
          vlc: { ver: '3.0.21', size: '38.2 MB', desc: 'Multimedia player and streamer' },
          jq: { ver: '1.7.1', size: '245 kB', desc: 'Lightweight and flexible command-line JSON processor' },
          ripgrep: { ver: '14.1.0', size: '1.7 MB', desc: 'Recursively searches directories for a regex pattern' },
          fzf: { ver: '0.55.0', size: '1.4 MB', desc: 'General-purpose command-line fuzzy finder' },
          bat: { ver: '0.24.0', size: '2.1 MB', desc: 'Cat clone with syntax highlighting and git integration' },
          tree: { ver: '2.1.3', size: '56 kB', desc: 'Displays an indented directory tree' },
          unzip: { ver: '6.0-28', size: '168 kB', desc: 'De-archiver for .zip files' },
          cmatrix: { ver: '2.0-6', size: '42 kB', desc: 'Simulates the display from "The Matrix"' },
          sl: { ver: '5.02-1', size: '24 kB', desc: 'Correct you if you type sl by mistake' },
          cowsay: { ver: '3.03+dfsg2', size: '28 kB', desc: 'Configurable talking cow' },
          lolcat: { ver: '100.0.1', size: '35 kB', desc: 'Rainbows and unicorns!' }
        };

        window.__wannaInstalled = window.__wannaInstalled || new Set();

        if (lower === 'sudo apt update' || lower === 'apt update') {
          const updateLines = [
            'Hit:1 http://deb.wannaos.org/wannaos stable InRelease',
            'Get:2 http://security.wannaos.org/wannaos-security stable-security InRelease [48.2 kB]',
            'Get:3 https://2001-470-ffe5-20ff-be24-11ff-fe5f-2ee5.sslip.io/repo main InRelease [12.4 kB]',
            'Get:4 http://deb.wannaos.org/wannaos stable/main amd64 Packages [1,420 kB]',
            'Fetched 1,481 kB in 1s (1,481 kB/s)',
            'Reading package lists... Done',
            'Building dependency tree... Done',
            'Reading state information... Done',
            `${Object.keys(FAKE_PKGS).length} packages can be upgraded. Run 'apt list --upgradable' to see them.`
          ];
          updateLines.forEach(l => printRaw(l, 'info'));
          return;
        }

        if (lower === 'apt list' || lower === 'sudo apt list' || lower === 'apt list --upgradable') {
          printRaw(`Available packages (${Object.keys(FAKE_PKGS).length}):`, 'info');
          printRaw(Object.keys(FAKE_PKGS).join('  '), 'info');
          return;
        }

        const installMatch = lower.match(/^(?:sudo\s+)?(?:apt(?:-get)?\s+)?install\s+(.+)$/);
        if (installMatch) {
          const reqPkgs = installMatch[1].replace(/-y/g, '').trim().split(/\s+/).filter(Boolean);
          if (!reqPkgs.length) {
            printRaw('E: No package specified.', 'error');
            return;
          }
          printRaw('Reading package lists... Done', 'info');
          printRaw('Building dependency tree... Done', 'info');
          printRaw('Reading state information... Done', 'info');
          const valid = [];
          const missing = [];
          reqPkgs.forEach(name => {
            if (FAKE_PKGS[name]) valid.push(name);
            else missing.push(name);
          });
          if (missing.length) {
            missing.forEach(m => printRaw(`E: Unable to locate package ${m}`, 'error'));
          }
          if (valid.length) {
            printRaw('The following NEW packages will be installed:', 'info');
            printRaw('  ' + valid.join(' '), 'info');
            valid.forEach((name, idx) => {
              const info = FAKE_PKGS[name];
              printRaw(`Get:${idx + 1} http://deb.wannaos.org/wannaos stable/main amd64 ${name} ${info.ver} [${info.size}]`, 'info');
              printRaw(`Selecting previously unselected package ${name}.`, 'info');
              printRaw(`Unpacking ${name} (${info.ver}) ...`, 'info');
              printRaw(`Setting up ${name} (${info.ver}) ...`, 'info');
              window.__wannaInstalled.add(name);
            });
            printRaw('Processing triggers for man-db ...', 'info');
            printRaw('Done! Installed: ' + valid.join(', '), 'info');
          }
          return;
        }

        if (lower === 'fastfetch' || lower === 'neofetch' || lower.startsWith('fastfetch ') || lower.startsWith('neofetch ')) {
          const isFast = lower.startsWith('fastfetch');
          const toolName = isFast ? 'fastfetch' : 'neofetch';
          const args = raw.slice(toolName.length).trim().split(/\s+/).filter(Boolean);

          const hasFlag = (...fs) => fs.some(f => args.includes(f));
          const getOptVal = (...fs) => {
            for (let i = 0; i < args.length; i++) {
              if (fs.includes(args[i]) && args[i + 1]) return args[i + 1];
              for (const f of fs) {
                if (args[i].startsWith(f + '=')) return args[i].slice(f.length + 1);
              }
            }
            return null;
          };

          if (hasFlag('-h', '--help')) {
            [
              `Usage: ${toolName} [options]`,
              'Options:',
              '  --live            Live updating system info (Esc/q or Ctrl+C to stop)',
              '  --json            Output system info in JSON format',
              '  --logo <name>     Switch ASCII logo: wanna | tux | minimal',
              '  --off             Disable ASCII logo',
              '  -v, --version     Show version info',
              '  -h, --help        Show this help message'
            ].forEach(l => printRaw(l, 'info'));
            return;
          }

          if (hasFlag('-v', '--version')) {
            printRaw(isFast ? 'fastfetch 2.28.0-wannaos (x86_64)' : 'neofetch 7.1.0-4 (WannaOS Edition)', 'info');
            return;
          }

          const buildFetchData = () => {
            const cores = navigator.hardwareConcurrency || 8;
            const mem = navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'N/A';
            const res = window.screen.width + 'x' + window.screen.height;
            const br = navigator.userAgent.includes('Brave') ? 'Brave' : 'Chromium';
            const installedCount = window.__wannaInstalled ? window.__wannaInstalled.size : 0;
            const upSec = Math.floor(performance.now() / 1000);
            const mm = String(Math.floor(upSec / 60)).padStart(2, '0');
            const ss = String(upSec % 60).padStart(2, '0');
            const cpuLoad = Math.min(99, Math.max(4, Math.floor(12 + Math.random() * 28)));
            return {
              os: 'WannaOS v2.0 x86_64',
              host: 'WannaOS Web Desktop',
              kernel: isFast ? '6.12.0-wannaos (Chromium WebEngine)' : 'Chromium WebEngine',
              uptime: `${mm}m ${ss}s`,
              packages: `${120 + installedCount} (apt)`,
              shell: 'wannash 2.0',
              resolution: res,
              cpu: `${cores} logical cores (${cpuLoad}%)`,
              memory: mem,
              browser: br,
              local_time: new Date().toLocaleTimeString('en-US', { hour12: false })
            };
          };

          if (hasFlag('--json')) {
            printRaw(JSON.stringify(buildFetchData(), null, 2), 'info');
            return;
          }

          const logoName = (getOptVal('--logo', '-l') || 'wanna').toLowerCase();
          const noLogo = hasFlag('--off', '--no-logo');

          const formatFetch = () => {
            const d = buildFetchData();
            const info = [
              'user@wannaos',
              '------------',
              `OS: ${d.os}`,
              `Host: ${d.host}`,
              `Kernel: ${d.kernel}`,
              `Uptime: ${d.uptime}`,
              `Packages: ${d.packages}`,
              `Shell: ${d.shell}`,
              `Resolution: ${d.resolution}`,
              `CPU: ${d.cpu}`,
              `Memory: ${d.memory}`,
              `Browser: ${d.browser}`,
              `Time: ${d.local_time}`
            ];
            if (noLogo) return info.join('\n');

            let art = [];
            if (logoName === 'tux') {
              art = [
                '    .--.     ',
                '   |o_o |    ',
                '   |:_/ |    ',
                '  //   \\ \\   ',
                ' (|     | )  ',
                "/'\\_   _/`\\  ",
                '\\___)=(___/  '
              ];
            } else if (logoName === 'minimal') {
              art = [
                '  [ WANNA ]  ',
                '  [  OS   ]  ',
                '  [ v2.0  ]  '
              ];
            } else {
              art = [
                '   __        __                 ___  ____  ',
                '   \\ \\      / /_ _ _ __  _ __  / _ \\/ ___| ',
                "    \\ \\ /\\ / / _` | '_ \\| '_ \\| | | \\___ \\ ",
                '     \\ V  V / (_| | | | | | | | |_| |___) |',
                '      \\_/\\_/ \\__,_|_| |_|_| |_|\\___/|____/ ',
                '                                           ',
                '   [ System Encrypted: 99.9% ]             '
              ];
            }

            const maxLen = Math.max(art.length, info.length);
            const padW = art.reduce((m, s) => Math.max(m, s.length), 0) + 3;
            const outLines = [];
            for (let i = 0; i < maxLen; i++) {
              const left = (art[i] || '').padEnd(padW);
              const right = info[i] || '';
              outLines.push(left + right);
            }
            return outLines.join('\n');
          };

          if (hasFlag('--live')) {
            const liveBox = document.createElement('pre');
            liveBox.className = 'term-line info';
            liveBox.style.cssText = 'margin:4px 0;white-space:pre;border-left:2px solid #ff2a2a;padding-left:8px;';
            liveBox.textContent = formatFetch() + '\n\n[LIVE mode — press Esc, q, or Ctrl+C to stop]';
            out.appendChild(liveBox);
            out.scrollTop = out.scrollHeight;

            const timer = setInterval(() => {
              if (!document.body.contains(liveBox)) {
                clearInterval(timer);
                window.removeEventListener('keydown', onStop);
                return;
              }
              liveBox.textContent = formatFetch() + '\n\n[LIVE mode — press Esc, q, or Ctrl+C to stop]';
              out.scrollTop = out.scrollHeight;
            }, 1000);

            const onStop = (ev) => {
              if (ev.key === 'Escape' || ev.key === 'q' || ev.key === 'Q' || (ev.ctrlKey && ev.key.toLowerCase() === 'c')) {
                clearInterval(timer);
                window.removeEventListener('keydown', onStop);
                liveBox.textContent = formatFetch() + '\n\n[LIVE mode stopped]';
              }
            };
            window.addEventListener('keydown', onStop);
            return;
          }

          formatFetch().split('\n').forEach(l => printRaw(l, 'info'));
          return;
        }

        if (lower === 'cat os' || lower === 'cat /etc/os-release') {
          const osInfo = [
            'NAME="WannaOS"',
            'VERSION="2.0 (Red Edition)"',
            'ID=wannaos',
            'ID_LIKE=debian',
            'PRETTY_NAME="WannaOS 2.0 (Secure Desktop)"',
            'HOME_URL="https://2001-470-ffe5-20ff-be24-11ff-fe5f-2ee5.sslip.io/"',
            'BUG_REPORT_URL="https://github.com/Ducthinh2014123"'
          ];
          osInfo.forEach(l => printRaw(l, 'info'));
          return;
        }
        // =========================
        // WannaOS interactive htop (with F6 Sort menu)
        // =========================

        if (lower === 'htop' || lower === 'top') {
          if (document.getElementById('wannaos-htop-overlay')) {
            printRaw('htop is already running.', 'info');
            return;
          }
          printRaw('Launching htop (F6: Sort, q/Esc: Quit)...', 'info');

          const overlay = document.createElement('div');
          overlay.id = 'wannaos-htop-overlay';
          overlay.style.cssText = [
            'position:fixed', 'inset:16px', 'z-index:99999',
            'background:#0a0a0a', 'color:#e0e0e0',
            'border:2px solid #ff2a2a', 'box-shadow:0 0 24px rgba(255,0,0,0.45)',
            'font-family:monospace', 'font-size:12px', 'line-height:1.35',
            'padding:10px 14px', 'overflow:hidden',
            'display:flex', 'flex-direction:column'
          ].join(';');

          const mainRow = document.createElement('div');
          mainRow.style.cssText = 'flex:1; display:flex; gap:10px; overflow:hidden;';

          const sortMenu = document.createElement('div');
          sortMenu.style.cssText = [
            'display:none', 'width:130px', 'flex-shrink:0',
            'background:#111', 'border:1px solid #2ecc71',
            'padding:4px 0', 'overflow:auto'
          ].join(';');

          const pre = document.createElement('pre');
          pre.style.cssText = 'margin:0; flex:1; overflow:auto; white-space:pre;';

          const footer = document.createElement('div');
          footer.style.cssText = 'margin-top:6px; padding-top:4px; border-top:1px solid #333; color:#aaa; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;';
          footer.innerHTML = '<span><b>F6</b>SortBy  <b>I</b>Invert  <b>↑/↓</b>Move  <b>Enter</b>Select  <b>q</b>/<b>Esc</b> Quit</span><span style="color:#ff4444">WannaOS htop v3.3.0</span>';

          mainRow.appendChild(sortMenu);
          mainRow.appendChild(pre);
          overlay.appendChild(mainRow);
          overlay.appendChild(footer);
          document.body.appendChild(overlay);

          const cores = Math.min(Math.max(navigator.hardwareConcurrency || 4, 2), 8);
          const totalMem = navigator.deviceMemory || 8;
          const startTs = Date.now();
          const procs = [
            { pid: 1,    user: 'root',     ni: 0,  virt: '168M', res: '14M',  cpu: 0.3,  mem: 0.2, cmd: '/sbin/init --wannaos' },
            { pid: 142,  user: 'root',     ni: 0,  virt: '412M', res: '48M',  cpu: 1.8,  mem: 0.8, cmd: 'wanna-compositor --red-glow' },
            { pid: 288,  user: 'Ducthinh', ni: 0,  virt: '1.2G', res: '240M', cpu: 8.4,  mem: 3.1, cmd: 'WannaOS Browser --proxy-bypass' },
            { pid: 315,  user: 'Ducthinh', ni: 0,  virt: '620M', res: '185M', cpu: 12.1, mem: 2.4, cmd: 'youtube-bvq.pages.dev (Piped API)' },
            { pid: 404,  user: 'Ducthinh', ni: 0,  virt: '96M',  res: '22M',  cpu: 1.2,  mem: 0.3, cmd: 'wannash 2.0 (terminal.js)' },
            { pid: 512,  user: 'root',     ni: -5, virt: '54M',  res: '12M',  cpu: 4.5,  mem: 0.2, cmd: 'decrypt.exe --waiting-for-key' },
            { pid: 619,  user: 'Ducthinh', ni: 0,  virt: '128M', res: '34M',  cpu: 0.7,  mem: 0.4, cmd: 'notepad.exe --buffer="hi hi"' },
            { pid: 733,  user: 'root',     ni: 0,  virt: '210M', res: '52M',  cpu: 2.3,  mem: 0.7, cmd: 'wannacry-custom-search rules.json' },
            { pid: 890,  user: 'Ducthinh', ni: 0,  virt: '48M',  res: '11M',  cpu: 0.9,  mem: 0.1, cmd: 'htop' }
          ];

          const sortCols = [
            { key: 'pid',  label: 'PID' },
            { key: 'user', label: 'USER' },
            { key: 'ni',   label: 'NI' },
            { key: 'cpu',  label: 'CPU%' },
            { key: 'mem',  label: 'MEM%' },
            { key: 'cmd',  label: 'Command' }
          ];
          let sortBy = 'cpu';
          let sortDesc = true;
          let menuOpen = false;
          let menuIdx = sortCols.findIndex(c => c.key === sortBy);

          function renderSortMenu() {
            if (!menuOpen) {
              sortMenu.style.display = 'none';
              return;
            }
            sortMenu.style.display = 'block';
            sortMenu.innerHTML = '<div style="background:#1b5e20;color:#fff;padding:2px 6px;font-weight:bold;margin-bottom:2px;">Sort by</div>';
            sortCols.forEach((col, i) => {
              const item = document.createElement('div');
              const isSel = i === menuIdx;
              const isCur = col.key === sortBy;
              item.style.cssText = 'padding:2px 8px;cursor:pointer;' + (isSel ? 'background:#00bcd4;color:#000;font-weight:bold;' : (isCur ? 'color:#33ff66;' : 'color:#ddd;'));
              item.textContent = (isCur ? '* ' : '  ') + col.label;
              item.onclick = () => {
                sortBy = col.key;
                sortDesc = (col.key === 'cpu' || col.key === 'mem');
                menuOpen = false;
                renderSortMenu();
                render();
              };
              sortMenu.appendChild(item);
            });
          }

          function makeBar(pct, width) {
            const filled = Math.round((pct / 100) * width);
            const empty = Math.max(0, width - filled);
            const color = pct > 75 ? '#ff3333' : (pct > 45 ? '#ffcc00' : '#33ff66');
            return `<span style="color:${color}">` + '|'.repeat(filled) + `</span><span style="color:#444">` + ' '.repeat(empty) + `</span>`;
          }

          function render() {
            const aliveProcs = procs.filter(pr => !(window.__wannaKilledPids && window.__wannaKilledPids.has(pr.pid)));
            const lines = [];
            for (let i = 0; i < cores; i++) {
              const pct = Math.min(99, Math.max(2, Math.floor(15 + Math.random() * 55)));
              lines.push(`  ${i + 1} [${makeBar(pct, 26)}${String(pct).padStart(4)}%]`);
            }
            const usedMem = (totalMem * (0.28 + Math.random() * 0.12)).toFixed(2);
            const memPct = Math.round((usedMem / totalMem) * 100);
            const upSec = Math.floor((Date.now() - startTs) / 1000);
            const hh = String(Math.floor(upSec / 3600)).padStart(2, '0');
            const mm = String(Math.floor((upSec % 3600) / 60)).padStart(2, '0');
            const ss = String(upSec % 60).padStart(2, '0');

            lines.push(`  Mem[${makeBar(memPct, 26)}${usedMem}G/${totalMem}G]   Tasks: ${aliveProcs.length}, 1 running`);
            lines.push(`  Swp[${makeBar(8, 26)}0.16G/2.00G]   Uptime: ${hh}:${mm}:${ss}  Sort: ${sortBy.toUpperCase()} ${sortDesc ? '▼' : '▲'}`);
            lines.push('');
            lines.push('<span style="background:#1b5e20;color:#fff">  PID USER      NI  VIRT   RES  S CPU% MEM%  Command                               </span>');

            const sorted = aliveProcs.map(pr => ({
              ...pr,
              cpu: Math.max(0.1, +(pr.cpu + (Math.random() - 0.5) * 4).toFixed(1))
            })).sort((a, b) => {
              let va = a[sortBy], vb = b[sortBy];
              if (typeof va === 'string') return sortDesc ? vb.localeCompare(va) : va.localeCompare(vb);
              return sortDesc ? vb - va : va - vb;
            });

            sorted.forEach(pr => {
              lines.push(
                `${String(pr.pid).padStart(5)} ${pr.user.padEnd(9)} ${String(pr.ni).padStart(2)} ${pr.virt.padStart(5)} ${pr.res.padStart(5)}  S ${pr.cpu.toFixed(1).padStart(4)} ${pr.mem.toFixed(1).padStart(4)}  ${pr.cmd}`
              );
            });

            pre.innerHTML = lines.join('\n');
          }

          renderSortMenu();
          render();
          const timer = setInterval(render, 1000);

          function onKey(e) {
            if (e.key === 'F6') {
              e.preventDefault();
              menuOpen = !menuOpen;
              if (menuOpen) menuIdx = sortCols.findIndex(c => c.key === sortBy);
              renderSortMenu();
              return;
            }
            if (menuOpen) {
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                menuIdx = (menuIdx - 1 + sortCols.length) % sortCols.length;
                renderSortMenu();
                return;
              }
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                menuIdx = (menuIdx + 1) % sortCols.length;
                renderSortMenu();
                return;
              }
              if (e.key === 'Enter') {
                e.preventDefault();
                sortBy = sortCols[menuIdx].key;
                sortDesc = (sortBy === 'cpu' || sortBy === 'mem');
                menuOpen = false;
                renderSortMenu();
                render();
                return;
              }
              if (e.key === 'Escape' || e.key === 'q' || e.key === 'Q') {
                e.preventDefault();
                menuOpen = false;
                renderSortMenu();
                return;
              }
              return;
            }
            if (e.key === 'i' || e.key === 'I') {
              sortDesc = !sortDesc;
              render();
              return;
            }
            if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
              clearInterval(timer);
              window.removeEventListener('keydown', onKey);
              overlay.remove();
            }
          }
          window.addEventListener('keydown', onKey);
          return;
        }

        // =========================
        // WannaOS kill / killall (syncs with htop)
        // =========================

        window.__wannaKilledPids = window.__wannaKilledPids || new Set();

        const killMatch = lower.match(/^(?:sudo\s+)?kill(?:\s+-9|\s+-15|\s+-sigkill|\s+-sigterm)?\s+(\d+)$/);
        if (killMatch) {
          const pid = Number(killMatch[1]);
          const procNames = {
            1: '/sbin/init --wannaos',
            142: 'wanna-compositor --red-glow',
            288: 'WannaOS Browser --proxy-bypass',
            315: 'youtube-bvq.pages.dev (Piped API)',
            404: 'wannash 2.0 (terminal.js)',
            512: 'decrypt.exe --waiting-for-key',
            619: 'notepad.exe --buffer="hi hi"',
            733: 'wannacry-custom-search rules.json',
            890: 'htop'
          };
          if (!procNames[pid]) {
            printRaw(`kill: (${pid}) - No such process`, 'error');
            return;
          }
          if (pid === 1) {
            printRaw('kill: (1) - Operation not permitted (cannot kill init!)', 'error');
            return;
          }
          if (window.__wannaKilledPids.has(pid)) {
            printRaw(`kill: (${pid}) - No such process (already terminated)`, 'error');
            return;
          }
          window.__wannaKilledPids.add(pid);
          printRaw(`[SIGKILL] Terminated PID ${pid} (${procNames[pid]})`, 'info');
          if (pid === 512) {
            printRaw('decrypt.exe has officially retired. Your files remain encrypted forever.', 'info');
          }
          return;
        }

        if (lower === 'sudo killall decrypt.exe' || lower === 'killall decrypt.exe') {
          if (window.__wannaKilledPids.has(512)) {
            printRaw('decrypt.exe: no process found', 'error');
          } else {
            window.__wannaKilledPids.add(512);
            printRaw('[SIGKILL] Killed decrypt.exe (PID 512). Enjoy your retirement!', 'info');
          }
          return;
        }

        // =========================
        // WannaOS sudo apt update kernel (1m download + 2m boot screen)
        // =========================

        if (lower === 'sudo apt update kernel' || lower === 'apt update kernel' || lower === 'sudo apt update kernel --corrupt' || lower === 'apt update kernel --corrupt') {
          const simulateCorrupt = lower.includes('--corrupt');
          if (window.__wannaKernelUpdating) {
            printRaw('E: Could not get lock /var/lib/dpkg/lock-frontend (kernel update already running)', 'error');
            return;
          }
          window.__wannaKernelUpdating = true;
          localStorage.setItem('wannaos_kernel_updating', '1');

          printRaw('Hit:1 http://deb.wannaos.org/wannaos stable InRelease', 'info');
          printRaw('Get:2 http://kernel.wannaos.org/linux-6.12 main amd64 Packages [148 MB]', 'info');
          printRaw('Downloading linux-image-6.12.0-wannaos-amd64 (estimated ~60s)...', 'info');

          const totalDownloadSec = 60;
          let dlSec = 0;

          const dlTimer = setInterval(() => {
            dlSec += 5;
            const pct = Math.min(100, Math.round((dlSec / totalDownloadSec) * 100));
            const mb = ((pct / 100) * 148).toFixed(1);
            printRaw(`[${pct}%] Fetching linux-image-6.12.0-wannaos (${mb} MB / 148.0 MB) ...`, 'info');

            if (dlSec >= totalDownloadSec) {
              clearInterval(dlTimer);
              printRaw('Fetched 148 MB in 60s (2.47 MB/s)', 'info');
              const expectedHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
              const actualHash = simulateCorrupt
                ? 'deadbeef00112233445566778899aabbccddeeff0123456789abcdefdeadbeef'
                : expectedHash;
              printRaw('Verifying SHA256 checksum for linux-image-6.12.0-wannaos-amd64.deb ...', 'info');
              printRaw('  Expected: ' + expectedHash, 'info');
              printRaw('  Actual:   ' + actualHash, 'info');
              if (actualHash !== expectedHash) {
                printRaw('E: SHA256SUM MISMATCH! Package appears corrupted or tampered with.', 'error');
                printRaw('E: Aborting kernel installation to protect system integrity.', 'error');
                printRaw('Keeping current kernel: linux-6.11.0-old (system unchanged).', 'info');
                window.__wannaKernelUpdating = false;
                localStorage.removeItem('wannaos_kernel_updating');
                return;
              }
              printRaw('SHA256 checksum verification PASSED (OK).', 'info');
              printRaw('Preparing reboot into WannaOS Kernel Installer...', 'info');

              setTimeout(() => {
                // Fullscreen boot update overlay (2 minutes = 120s)
                const boot = document.createElement('div');
                boot.id = 'wannaos-kernel-boot';
                boot.style.cssText = [
                  'position:fixed', 'inset:0', 'z-index:2147483647',
                  'background:#050000', 'color:#f1f1f1',
                  'font-family:monospace',
                  'display:flex', 'flex-direction:column',
                  'align-items:center', 'justify-content:center',
                  'gap:18px', 'user-select:none'
                ].join(';');

                boot.innerHTML = [
                  '<pre style="color:#ff2a2a;font-size:15px;line-height:1.2;margin:0;text-shadow:0 0 12px rgba(255,0,0,0.6);">',
                  '   __        __                 ___  ____  \n',
                  '   \\ \\      / /_ _ _ __  _ __  / _ \\/ ___| \n',
                  '    \\ \\ /\\ / / _` | \'_ \\| \'_ \\| | | \\___ \\ \n',
                  '     \\ V  V / (_| | | | | | | | |_| |___) |\n',
                  '      \\_/\\_/ \\__,_|_| |_|_| |_|\\___/|____/ ',
                  '</pre>',
                  '<div id="wk-title" style="font-size:18px;letter-spacing:1px;color:#fff;">Updating WannaOS Kernel... 0%</div>',
                  '<div style="width:420px;max-width:85vw;height:18px;border:1px solid #ff2a2a;background:#140000;padding:2px;box-shadow:0 0 14px rgba(255,0,0,0.35);">',
                  '  <div id="wk-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#aa0000,#ff3333);transition:width 0.4s linear;"></div>',
                  '</div>',
                  '<div id="wk-sub" style="font-size:13px;color:#aaa;">Do not close your browser or turn off WannaOS.</div>',
                  '<div id="wk-eta" style="font-size:12px;color:#ff6666;">Stage: Installing modules (02:00 remaining)</div>'
                ].join('');

                document.body.appendChild(boot);

                const totalBootSec = 120;
                const startBoot = Date.now();
                const stages = [
                  'Extracting vmlinuz-6.12.0-wannaos',
                  'Installing kernel modules (/lib/modules)',
                  'Updating initramfs image',
                  'Rebuilding GRUB bootloader config',
                  'Patching WannaOS red-glow compositor',
                  'Finalizing kernel swap'
                ];

                const bootTimer = setInterval(() => {
                  const elapsed = (Date.now() - startBoot) / 1000;
                  const pct = Math.min(100, Math.floor((elapsed / totalBootSec) * 100));
                  const rem = Math.max(0, Math.ceil(totalBootSec - elapsed));
                  const mm = String(Math.floor(rem / 60)).padStart(2, '0');
                  const ss = String(rem % 60).padStart(2, '0');
                  const stageIdx = Math.min(stages.length - 1, Math.floor((pct / 100) * stages.length));

                  const titleEl = document.getElementById('wk-title');
                  const barEl = document.getElementById('wk-bar');
                  const etaEl = document.getElementById('wk-eta');

                  if (titleEl) titleEl.textContent = 'Updating WannaOS Kernel... ' + pct + '%';
                  if (barEl) barEl.style.width = pct + '%';
                  if (etaEl) etaEl.textContent = 'Stage: ' + stages[stageIdx] + ' (' + mm + ':' + ss + ' remaining)';

                  if (elapsed >= totalBootSec) {
                    clearInterval(bootTimer);
                    if (titleEl) titleEl.textContent = 'Updating WannaOS Kernel... 100%';
                    if (etaEl) etaEl.textContent = 'Update complete! Rebooting WannaOS...';
                    setTimeout(() => {
                      window.__wannaKernelUpdating = false;
                      localStorage.removeItem('wannaos_kernel_updating');
                      location.reload();
                    }, 1500);
                  }
                }, 500);
              }, 1200);
            }
          }, 5000);
          return;
        }

        // =========================
        // WannaOS Task Manager (syncs with htop & sudo kill)
        // =========================

        if (lower === 'taskmgr' || lower === 'taskmanager' || lower === 'task mgr') {
          if (document.getElementById('wannaos-taskmgr-overlay')) {
            printRaw('Task Manager is already open.', 'info');
            return;
          }
          window.__wannaKilledPids = window.__wannaKilledPids || new Set();
          printRaw('Opening WannaOS Task Manager (Esc to close)...', 'info');

          const win = document.createElement('div');
          win.id = 'wannaos-taskmgr-overlay';
          win.style.cssText = [
            'position:fixed', 'top:8%', 'left:50%', 'transform:translateX(-50%)',
            'width:740px', 'max-width:94vw', 'height:490px', 'max-height:85vh',
            'z-index:99999', 'background:#141417', 'color:#f0f0f0',
            'border:1px solid #ff2a2a', 'border-radius:8px',
            'box-shadow:0 12px 42px rgba(0,0,0,0.75), 0 0 18px rgba(255,42,42,0.28)',
            'font-family:"Segoe UI",system-ui,monospace', 'font-size:13px',
            'display:flex', 'flex-direction:column', 'overflow:hidden', 'user-select:none'
          ].join(';');

          const titleBar = document.createElement('div');
          titleBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#1f1212;border-bottom:1px solid #3a1f1f;';
          titleBar.innerHTML = '<span style="font-weight:700;color:#fff;">Task Manager <span style="color:#ff4444;font-weight:400;font-size:12px;">— WannaOS 2.0</span></span>';
          const closeBtn = document.createElement('button');
          closeBtn.textContent = '✕';
          closeBtn.style.cssText = 'background:transparent;border:none;color:#ccc;font-size:15px;cursor:pointer;padding:2px 6px;';
          titleBar.appendChild(closeBtn);

          const tabBar = document.createElement('div');
          tabBar.style.cssText = 'display:flex;gap:4px;padding:6px 12px;background:#1a1a1f;border-bottom:1px solid #2c2c34;';
          const mkTab = (label) => {
            const b = document.createElement('button');
            b.textContent = label;
            b.style.cssText = 'padding:5px 14px;border:none;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;background:transparent;color:#aaa;';
            return b;
          };
          const tabProc = mkTab('Processes');
          const tabPerf = mkTab('Performance');
          tabBar.appendChild(tabProc);
          tabBar.appendChild(tabPerf);

          const body = document.createElement('div');
          body.style.cssText = 'flex:1;overflow:auto;padding:10px 14px;display:flex;flex-direction:column;';

          const footer = document.createElement('div');
          footer.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#1a1a1f;border-top:1px solid #2c2c34;';
          const statusLbl = document.createElement('span');
          statusLbl.style.cssText = 'font-size:12px;color:#999;';
          const endBtn = document.createElement('button');
          endBtn.textContent = 'End task';
          endBtn.disabled = true;
          endBtn.style.cssText = 'padding:5px 14px;border-radius:4px;border:1px solid #555;background:#2a2a30;color:#888;cursor:not-allowed;font-size:12px;font-weight:600;';
          footer.appendChild(statusLbl);
          footer.appendChild(endBtn);

          win.appendChild(titleBar);
          win.appendChild(tabBar);
          win.appendChild(body);
          win.appendChild(footer);
          document.body.appendChild(win);

          const cores = Math.min(Math.max(navigator.hardwareConcurrency || 4, 2), 16);
          const totalMem = navigator.deviceMemory || 8;
          const startTs = Date.now();
          const baseProcs = [
            { pid: 1,   name: 'init (WannaOS)',    user: 'root',     cpu: 0.3,  mem: 14,  status: 'Running' },
            { pid: 142, name: 'wanna-compositor',  user: 'root',     cpu: 1.8,  mem: 48,  status: 'Running' },
            { pid: 288, name: 'WannaOS Browser',   user: 'Ducthinh', cpu: 8.4,  mem: 240, status: 'Running' },
            { pid: 315, name: 'youtube-bvq.pages', user: 'Ducthinh', cpu: 12.1, mem: 185, status: 'Running' },
            { pid: 404, name: 'wannash 2.0',       user: 'Ducthinh', cpu: 1.2,  mem: 22,  status: 'Running' },
            { pid: 512, name: 'decrypt.exe',       user: 'root',     cpu: 4.5,  mem: 12,  status: 'Waiting' },
            { pid: 619, name: 'notepad.exe',       user: 'Ducthinh', cpu: 0.7,  mem: 34,  status: 'Running' },
            { pid: 733, name: 'custom-search-srv', user: 'root',     cpu: 2.3,  mem: 52,  status: 'Running' },
            { pid: 890, name: 'htop',              user: 'Ducthinh', cpu: 0.9,  mem: 11,  status: 'Running' }
          ];

          let activeTab = 'proc';
          let selectedPid = null;
          const cpuHist = Array(24).fill(18);
          const memHist = Array(24).fill(38);

          function setTabStyles() {
            tabProc.style.background = activeTab === 'proc' ? '#ff2a2a' : 'transparent';
            tabProc.style.color = activeTab === 'proc' ? '#fff' : '#aaa';
            tabPerf.style.background = activeTab === 'perf' ? '#ff2a2a' : 'transparent';
            tabPerf.style.color = activeTab === 'perf' ? '#fff' : '#aaa';
            endBtn.style.display = activeTab === 'proc' ? 'inline-block' : 'none';
          }

          function updateEndBtn() {
            if (selectedPid !== null && !window.__wannaKilledPids.has(selectedPid)) {
              endBtn.disabled = false;
              endBtn.style.background = '#c62828';
              endBtn.style.borderColor = '#ff5252';
              endBtn.style.color = '#fff';
              endBtn.style.cursor = 'pointer';
            } else {
              endBtn.disabled = true;
              endBtn.style.background = '#2a2a30';
              endBtn.style.borderColor = '#555';
              endBtn.style.color = '#888';
              endBtn.style.cursor = 'not-allowed';
            }
          }

          function renderBarGraph(arr, color) {
            return '<div style="display:flex;align-items:flex-end;gap:3px;height:68px;padding:6px;background:#0c0c10;border:1px solid #2b2b33;border-radius:4px;">' +
              arr.map(v => '<div style="flex:1;height:' + Math.max(4, Math.min(100, v)) + '%;background:' + color + ';border-radius:2px 2px 0 0;"></div>').join('') +
              '</div>';
          }

          function render() {
            setTabStyles();
            const alive = baseProcs.filter(pr => !window.__wannaKilledPids.has(pr.pid));
            const curCpu = Math.min(99, Math.max(4, Math.round(alive.reduce((s, p) => s + p.cpu, 0) + (Math.random() * 14 - 5))));
            const usedMB = alive.reduce((s, p) => s + p.mem, 0) + Math.round(Math.random() * 32);
            const memPct = Math.min(99, Math.max(8, Math.round((usedMB / (totalMem * 1024)) * 100) + 22));
            cpuHist.push(curCpu); cpuHist.shift();
            memHist.push(memPct); memHist.shift();

            const upSec = Math.floor((Date.now() - startTs) / 1000);
            const mm = String(Math.floor(upSec / 60)).padStart(2, '0');
            const ss = String(upSec % 60).padStart(2, '0');
            statusLbl.textContent = 'Processes: ' + alive.length + '  |  CPU: ' + curCpu + '%  |  Memory: ' + memPct + '%  |  Uptime: 00:' + mm + ':' + ss;

            if (activeTab === 'proc') {
              let html = '<table style="width:100%;border-collapse:collapse;font-size:12px;">';
              html += '<thead><tr style="text-align:left;color:#aaa;border-bottom:1px solid #333;">' +
                      '<th style="padding:6px;">PID</th><th style="padding:6px;">Name</th><th style="padding:6px;">User</th>' +
                      '<th style="padding:6px;">Status</th><th style="padding:6px;text-align:right;">CPU</th><th style="padding:6px;text-align:right;">Memory</th></tr></thead><tbody>';
              alive.forEach(pr => {
                const liveCpu = Math.max(0.1, +(pr.cpu + (Math.random() - 0.5) * 2.5).toFixed(1));
                const isSel = pr.pid === selectedPid;
                html += '<tr data-pid="' + pr.pid + '" style="cursor:pointer;border-bottom:1px solid #222;background:' + (isSel ? '#3b1515' : 'transparent') + ';">' +
                        '<td style="padding:6px;color:#ff8a80;font-family:monospace;">' + pr.pid + '</td>' +
                        '<td style="padding:6px;color:#fff;font-weight:' + (isSel ? '700' : '400') + ';">' + pr.name + '</td>' +
                        '<td style="padding:6px;color:#bbb;">' + pr.user + '</td>' +
                        '<td style="padding:6px;color:' + (pr.status === 'Waiting' ? '#ffcc00' : '#4caf50') + ';">' + pr.status + '</td>' +
                        '<td style="padding:6px;text-align:right;font-family:monospace;">' + liveCpu.toFixed(1) + '%</td>' +
                        '<td style="padding:6px;text-align:right;font-family:monospace;">' + pr.mem + ' MB</td></tr>';
              });
              html += '</tbody></table>';
              body.innerHTML = html;
              body.querySelectorAll('tr[data-pid]').forEach(tr => {
                tr.onclick = () => {
                  selectedPid = Number(tr.getAttribute('data-pid'));
                  updateEndBtn();
                  render();
                };
              });
              updateEndBtn();
            } else {
              body.innerHTML =
                '<div style="display:flex;flex-direction:column;gap:14px;">' +
                '  <div><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#ff5252;">CPU Utilization</b><span>' + curCpu + '% (' + cores + ' Logical Cores)</span></div>' + renderBarGraph(cpuHist, '#ff3333') + '</div>' +
                '  <div><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#42a5f5;">Memory Usage</b><span>' + (usedMB / 1024).toFixed(2) + ' / ' + totalMem + ' GB (' + memPct + '%)</span></div>' + renderBarGraph(memHist, '#42a5f5') + '</div>' +
                '  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px;background:#0c0c10;border:1px solid #2b2b33;border-radius:4px;font-size:12px;">' +
                '    <div>Processes: <b style="color:#fff;">' + alive.length + '</b></div>' +
                '    <div>Up time: <b style="color:#fff;">00:' + mm + ':' + ss + '</b></div>' +
                '    <div>Base speed: <b style="color:#fff;">2.60 GHz</b></div>' +
                '    <div>Kernel: <b style="color:#33ff66;">6.12.0-wannaos</b></div>' +
                '  </div>' +
                '</div>';
            }
          }

          tabProc.onclick = () => { activeTab = 'proc'; render(); };
          tabPerf.onclick = () => { activeTab = 'perf'; render(); };
          endBtn.onclick = () => {
            if (selectedPid === null) return;
            if (selectedPid === 1) {
              printRaw('Task Manager: Cannot terminate PID 1 (init)!', 'error');
              return;
            }
            window.__wannaKilledPids.add(selectedPid);
            printRaw('Task Manager: Ended task PID ' + selectedPid + '.', 'info');
            selectedPid = null;
            updateEndBtn();
            render();
          };

          function closeMgr() {
            clearInterval(timer);
            window.removeEventListener('keydown', onKey);
            win.remove();
          }
          function onKey(e) {
            if (e.key === 'Escape') {
              e.preventDefault();
              closeMgr();
            }
          }
          closeBtn.onclick = closeMgr;
          window.addEventListener('keydown', onKey);

          render();
          const timer = setInterval(render, 1000);
          return;
        }

        // =========================
        // WannaOS sudo rm -rf / --no-preserve-root (trôi log -> bricked -> grub rescue>)
        // =========================

        if (localStorage.getItem('wannaos_destroyed') === '1') {
          if (lower.includes('reboot')) {
            printRaw('bash: /sbin/reboot: No such file or directory', 'error');
          } else {
            printRaw('bash: ' + lower.split(' ')[0] + ': command not found (root filesystem wiped)', 'error');
          }
          printRaw('Kernel panic - not syncing: Attempted to kill init! Close this tab and open a new tab for grub rescue>.', 'error');
          return;
        }

        if (
          lower === 'sudo rm -rf / --no-preserve-root' ||
          lower === 'sudo rm -rf /* --no-preserve-root' ||
          lower === 'rm -rf / --no-preserve-root' ||
          lower === 'rm -rf /* --no-preserve-root'
        ) {
          if (window.__wannaWiping) {
            printRaw('rm: deletion already in progress...', 'error');
            return;
          }
          window.__wannaWiping = true;
          const logs = [
            "rm: removed '/var/log/syslog'",
            "rm: removed '/var/log/kern.log'",
            "rm: removed '/var/cache/apt/archives/*'",
            "rm: removed '/etc/hostname'",
            "rm: removed '/etc/fstab'",
            "rm: removed '/etc/passwd'",
            "rm: removed '/etc/shadow'",
            "rm: removed '/home/Ducthinh/.bashrc'",
            "rm: removed '/home/Ducthinh/Desktop/*'",
            "rm: removed '/usr/share/doc/*'",
            "rm: removed '/usr/lib/x86_64-linux-gnu/libc.so.6'",
            "rm: removed '/usr/bin/apt'",
            "rm: removed '/usr/bin/sudo'",
            "rm: removed '/usr/bin/python3'",
            "rm: removed '/usr/bin/ls'",
            "rm: removed '/bin/bash'",
            "rm: removed '/sbin/reboot'",
            "rm: removed '/sbin/init'",
            "rm: removed '/lib/modules/6.12.0-wannaos/*'",
            "rm: removed '/boot/vmlinuz-6.12.0-wannaos'",
            "rm: removed '/boot/initrd.img-6.12.0-wannaos'",
            "rm: removed '/boot/grub/i386-pc/normal.mod'",
            "rm: removed '/boot/grub/grub.cfg'",
            "rm: cannot remove '/proc': Device or resource busy",
            "rm: cannot remove '/sys': Device or resource busy",
            "rm: cannot remove '/dev': Device or resource busy"
          ];
          let idx = 0;
          const t = setInterval(() => {
            if (idx < logs.length) {
              printRaw(logs[idx], logs[idx].includes('cannot remove') ? 'error' : 'info');
              idx++;
            } else {
              clearInterval(t);
              localStorage.setItem('wannaos_destroyed', '1');
              window.__wannaWiping = false;
              printRaw('--- [ SYSTEM DESTROYED ] ---', 'error');
              printRaw('All system binaries and /boot/grub/normal.mod have been deleted.', 'error');
              printRaw('sudo reboot and all commands are now dead. Close this tab and open a new tab (+).', 'info');
            }
          }, 180);
          return;
        }

        // =========================
        // WannaOS Total System Failure Simulation (5 scenarios + reset)
        // =========================

        if (lower === 'reset-sim' || lower === 'sudo reset-sim') {
          localStorage.removeItem('wannaos_fail_scenario');
          localStorage.removeItem('wannaos_destroyed');
          localStorage.removeItem('wannaos_kernel_updating');
          localStorage.removeItem('wannaos_recovery_failed');
          printRaw('[ OK ] WannaOS simulation state reset to clean defaults.', 'info');
          return;
        }

        if (lower === 'fail' || lower === 'fail list' || lower === 'sudo fail') {
          printRaw('WannaOS 2.0 Total System Failure Scenarios:', 'info');
          printRaw('  fail update    - Interrupted kernel update', 'info');
          printRaw('  fail grub      - Missing GRUB modules (normal.mod)', 'info');
          printRaw('  fail binaries  - Missing system binaries (/bin, /usr/bin, /usr/lib, /etc)', 'info');
          printRaw('  fail config    - Corrupted boot configuration (grub.cfg)', 'info');
          printRaw('  fail recovery  - Failed recovery attempt', 'info');
          printRaw('  reset-sim      - Restore clean simulation state', 'info');
          return;
        }

        const failMatch = lower.match(/^(?:sudo\s+)?fail\s+(update|grub|binaries|config|recovery)$/);
        if (failMatch) {
          const sc = failMatch[1];
          localStorage.setItem('wannaos_fail_scenario', sc);
          localStorage.setItem('wannaos_destroyed', '1');
          printRaw('SYSTEM DESTROYED — Triggering scenario: ' + sc, 'error');
          printRaw('Critical system binaries unavailable.', 'error');
          printRaw('GRUB normal.mod not found.', 'error');
          printRaw('Entering GRUB Rescue Mode on next boot...', 'info');
          setTimeout(() => location.reload(), 1200);
          return;
        }

        if (
          !COMMANDS[lower]
        ) {

          const url =
            SEARCH_ENGINES[DEFAULT_ENGINE] +
            encodeURIComponent(raw);

          printRaw(
            `Searching DuckDuckGo: ${raw}`,
            'info'
          );

          openBrowser(url);

          return;
        }

        // =========================
        // commands
        // =========================

        const result = COMMANDS[lower]();

        if (result === '__CLEAR__') {

          out.innerHTML = '';

        } else if (result === '__EXIT__') {

          WannaWM.close('terminal');

        } else {

          print(result);
        }

      }

      // =========================
      // history up/down
      // =========================

      else if (e.key === 'ArrowUp') {

        e.preventDefault();

        histIdx = Math.min(
          histIdx + 1,
          history.length - 1
        );

        input.value = history[histIdx] || '';
      }

      else if (e.key === 'ArrowDown') {

        e.preventDefault();

        histIdx = Math.max(histIdx - 1, -1);

        input.value =
          histIdx >= 0
            ? history[histIdx]
            : '';
      }
    });

    setTimeout(() => input.focus(), 100);
  }

  return { open };

})();

// =========================
// WannaOS GRUB 2.12 + American Megatrends 2022 UEFI BIOS
// =========================
(function () {
  if (localStorage.getItem('wannaos_kernel_updating') !== '1') return;

  function showAmiBios(onExit) {
    if (document.getElementById('wannaos-ami-bios')) return;
    const bios = document.createElement('div');
    bios.id = 'wannaos-ami-bios';
    bios.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:2147483647',
      'background:#0000aa', 'color:#ffffff',
      'font-family:"Courier New",monospace', 'font-size:14px',
      'display:flex', 'flex-direction:column', 'user-select:none'
    ].join(';');

    const defaultCfg = {
      language: 'English',
      vtx: true,
      hyperThreading: true,
      turboBoost: true,
      xmpProfile: 'Profile 1 (DDR4-3200)',
      storageMode: 'AHCI',
      usbLegacy: true,
      networkPxe: true,
      sha256Verify: true,
      numLock: true,
      fastBoot: false,
      bootTimeout: '5 sec',
      bootMode: 'UEFI Only',
      bootFirst: 'WannaOS 2.0 (GRUB 2.12)',
      grubEntry: 'WannaOS 2.0 (linux-6.12.0)',
      secureBoot: false,
      tpmActive: true,
      adminPass: false,
      pcieGen: 'Gen4 (Auto)',
      igpuMem: '512 MB'
    };

    let savedCfg = {};
    try { savedCfg = JSON.parse(localStorage.getItem('wannaos_bios_config') || '{}'); } catch (_) {}
    let cfg = { ...defaultCfg, ...savedCfg };

    const tabs = ['Main', 'Advanced', 'Boot', 'Security', 'Chipset', 'Diagnostics', 'Save & Exit'];
    let tabIdx = 0;
    let itemIdx = 0;
    let diagState = {
      cpu: 'Ready',
      mem: 'Ready',
      storage: 'Ready',
      boot: 'Ready'
    };

    const cores = navigator.hardwareConcurrency || 8;
    const memGB = navigator.deviceMemory || 16;
    const ua = navigator.userAgent.includes('Brave') ? 'Brave Engine' : 'Chromium Engine';

    function getItems(tab) {
      if (tab === 'Main') {
        return [
          { label: 'BIOS Vendor', val: 'American Megatrends Inc.', ro: true },
          { label: 'UEFI Version', val: '5.27 (UEFI 2.8)', ro: true },
          { label: 'Project Version', val: 'WANNAOS 2.0 x64 (2022)', ro: true },
          { label: 'Processor', val: 'Virtual x86_64 (' + cores + ' Cores)', ro: true },
          { label: 'Total Memory', val: (memGB * 1024) + ' MB (DDR4-3200)', ro: true },
          { label: 'Host Engine', val: ua, ro: true },
          { label: 'System Date/Time', val: new Date().toLocaleString('en-US', { hour12: false }), ro: true },
          { label: 'System Language', key: 'language', type: 'cycle', choices: ['English', 'Tiếng Việt'] }
        ];
      }
      if (tab === 'Advanced') {
        return [
          { label: 'CPU: Intel VT-x / AMD-V', key: 'vtx', type: 'bool' },
          { label: 'CPU: Hyper-Threading', key: 'hyperThreading', type: 'bool' },
          { label: 'CPU: Turbo Boost', key: 'turboBoost', type: 'bool' },
          { label: 'Memory Configuration (XMP)', key: 'xmpProfile', type: 'cycle', choices: ['Disabled', 'Profile 1 (DDR4-3200)', 'Profile 2 (DDR4-3600)'] },
          { label: 'Storage Mode (SATA/NVMe)', key: 'storageMode', type: 'cycle', choices: ['AHCI', 'RAID', 'IDE Legacy'] },
          { label: 'USB: Legacy USB Support', key: 'usbLegacy', type: 'bool' },
          { label: 'Network Stack (IPv4 PXE)', key: 'networkPxe', type: 'bool' },
          { label: 'Kernel SHA256 Checksum Verify', key: 'sha256Verify', type: 'bool' }
        ];
      }
      if (tab === 'Boot') {
        return [
          { label: 'Boot Priority #1', key: 'bootFirst', type: 'cycle', choices: ['WannaOS 2.0 (GRUB 2.12)', 'WannaOS Recovery (linux-6.11.0)', 'UEFI: Network Stack'] },
          { label: 'Default GRUB Entry', key: 'grubEntry', type: 'cycle', choices: ['WannaOS 2.0 (linux-6.12.0)', 'Recovery Mode', 'Previous Kernel (6.11.0)'] },
          { label: 'Boot Timeout', key: 'bootTimeout', type: 'cycle', choices: ['0 sec', '3 sec', '5 sec', '10 sec'] },
          { label: 'Boot Mode Select', key: 'bootMode', type: 'cycle', choices: ['UEFI Only', 'Legacy + UEFI (CSM)'] },
          { label: 'Fast Boot', key: 'fastBoot', type: 'bool' },
          { label: 'Bootup NumLock State', key: 'numLock', type: 'onoff' }
        ];
      }
      if (tab === 'Security') {
        return [
          { label: 'Administrator Password', key: 'adminPass', type: 'pass' },
          { label: 'Secure Boot', key: 'secureBoot', type: 'bool' },
          { label: 'TPM 2.0 Device State', key: 'tpmActive', type: 'bool' }
        ];
      }
      if (tab === 'Chipset') {
        return [
          { label: 'Chipset Information', val: 'WannaCorp W790 Virtual PCH', ro: true },
          { label: 'PCIe Link Speed', key: 'pcieGen', type: 'cycle', choices: ['Gen4 (Auto)', 'Gen3', 'Gen2'] },
          { label: 'Integrated Graphics (DVMT)', key: 'igpuMem', type: 'cycle', choices: ['256 MB', '512 MB', '1024 MB'] },
          { label: 'Primary Display Adapter', val: 'IGF (Chromium WebGPU)', ro: true }
        ];
      }
      if (tab === 'Diagnostics') {
        return [
          { label: 'CPU Test (' + cores + ' Cores)', val: diagState.cpu, action: 'diag_cpu' },
          { label: 'Memory Test (' + memGB + ' GB)', val: diagState.mem, action: 'diag_mem' },
          { label: 'Storage Test (Virtual Disk)', val: diagState.storage, action: 'diag_storage' },
          { label: 'Bootloader Test (GRUB 2.12)', val: diagState.boot, action: 'diag_boot' },
          { label: '>> Run All Diagnostics', val: '', action: 'diag_all' }
        ];
      }
      return [
        { label: 'Save Changes and Exit (F10)', action: 'save' },
        { label: 'Discard Changes', action: 'discard_stay' },
        { label: 'Load Optimized Defaults (F9)', action: 'reset' },
        { label: 'Exit Without Saving (Esc)', action: 'discard' }
      ];
    }

    function fmtVal(item) {
      if (item.ro) return item.val;
      if (item.action && item.action.startsWith('diag_')) return item.val ? '[' + item.val + ']' : '';
      if (item.action) return '';
      if (item.type === 'bool') return '[' + (cfg[item.key] ? 'Enabled' : 'Disabled') + ']';
      if (item.type === 'onoff') return '[' + (cfg[item.key] ? 'On' : 'Off') + ']';
      if (item.type === 'pass') return '[' + (cfg[item.key] ? 'Installed' : 'Not Installed') + ']';
      if (item.type === 'cycle') return '[' + cfg[item.key] + ']';
      return '';
    }

    function runDiag(target) {
      const brokenKernel = localStorage.getItem('wannaos_kernel_updating') === '1';
      const setRes = (key, res) => { diagState[key] = res; renderBios(); };
      if (target === 'cpu' || target === 'all') {
        setRes('cpu', 'TESTING...');
        setTimeout(() => setRes('cpu', 'PASS'), 400);
      }
      if (target === 'mem' || target === 'all') {
        setRes('mem', 'TESTING...');
        setTimeout(() => setRes('mem', 'PASS'), 700);
      }
      if (target === 'storage' || target === 'all') {
        setRes('storage', 'TESTING...');
        setTimeout(() => setRes('storage', 'PASS'), 1000);
      }
      if (target === 'boot' || target === 'all') {
        setRes('boot', 'TESTING...');
        setTimeout(() => setRes('boot', brokenKernel ? 'WARN: INTERRUPTED' : 'PASS'), 1200);
      }
    }

    function triggerItem(item) {
      if (!item || item.ro) return;
      if (item.type === 'bool' || item.type === 'onoff' || item.type === 'pass') {
        cfg[item.key] = !cfg[item.key];
        renderBios();
      } else if (item.type === 'cycle') {
        const cur = item.choices.indexOf(cfg[item.key]);
        cfg[item.key] = item.choices[(cur + 1) % item.choices.length];
        renderBios();
      } else if (item.action === 'diag_cpu') {
        runDiag('cpu');
      } else if (item.action === 'diag_mem') {
        runDiag('mem');
      } else if (item.action === 'diag_storage') {
        runDiag('storage');
      } else if (item.action === 'diag_boot') {
        runDiag('boot');
      } else if (item.action === 'diag_all') {
        runDiag('all');
      } else if (item.action === 'save') {
        localStorage.setItem('wannaos_bios_config', JSON.stringify(cfg));
        closeBios(true, cfg.bootFirst);
      } else if (item.action === 'discard_stay') {
        cfg = { ...defaultCfg, ...savedCfg };
        renderBios();
      } else if (item.action === 'discard') {
        closeBios(false, cfg.bootFirst);
      } else if (item.action === 'reset') {
        cfg = { ...defaultCfg };
        renderBios();
      }
    }

    const topBar = document.createElement('div');
    topBar.style.cssText = 'background:#aaaaaa;color:#000080;padding:4px 12px;font-weight:bold;text-align:center;';
    topBar.textContent = 'Aptio Setup Utility - Copyright (C) 2022 American Megatrends, Inc. — WannaCorp Firmware';

    const navBar = document.createElement('div');
    navBar.style.cssText = 'background:#000080;padding:4px 12px;display:flex;flex-wrap:wrap;gap:12px;border-bottom:2px solid #fff;';

    const bodyArea = document.createElement('div');
    bodyArea.style.cssText = 'flex:1;display:flex;border:2px solid #fff;margin:8px;background:#0000aa;';

    const leftPane = document.createElement('div');
    leftPane.style.cssText = 'flex:2;padding:16px;border-right:2px solid #fff;line-height:1.85;color:#fff;overflow:auto;';

    const rightPane = document.createElement('div');
    rightPane.style.cssText = 'flex:1;padding:16px;color:#ffff55;font-size:13px;line-height:1.6;';
    rightPane.innerHTML = 'Item Specific Help<br><br><b>← / →</b> Switch tab<br><b>↑ / ↓</b> Select item<br><b>Enter / Space</b> Change / Run<br><b>F9</b> Load Defaults<br><b>F10</b> Save & Exit<br><b>Esc</b> Exit Without Saving<br><br><span style="color:#aaa;">Simulated inside WannaOS localStorage.<br>Host BIOS is untouched.</span>';

    const bottomBar = document.createElement('div');
    bottomBar.style.cssText = 'background:#aaaaaa;color:#000;padding:4px 12px;font-size:12px;display:flex;justify-content:space-between;';
    bottomBar.innerHTML = '<span><b>←→</b>:Tab  <b>↑↓</b>:Select  <b>Enter</b>:Change  <b>F9</b>:Defaults  <b>F10</b>:Save & Exit  <b>ESC</b>:Exit</span><span>AMI BIOS 2022 • 7 Tabs</span>';

    function renderBios() {
      navBar.innerHTML = '';
      tabs.forEach((t, i) => {
        const sp = document.createElement('span');
        sp.textContent = ' ' + t + ' ';
        sp.style.cssText = 'cursor:pointer;padding:1px 6px;' + (i === tabIdx ? 'background:#aaaaaa;color:#000080;font-weight:bold;' : 'color:#fff;');
        sp.onclick = () => { tabIdx = i; itemIdx = 0; renderBios(); };
        navBar.appendChild(sp);
      });
      const items = getItems(tabs[tabIdx]);
      if (itemIdx >= items.length) itemIdx = 0;
      leftPane.innerHTML = '';
      items.forEach((item, i) => {
        const row = document.createElement('div');
        const isSel = i === itemIdx;
        row.style.cssText = 'display:flex;justify-content:space-between;padding:2px 8px;cursor:' + (item.ro ? 'default' : 'pointer') + ';' + (isSel ? 'background:#aaaaaa;color:#000080;font-weight:bold;' : 'color:' + (item.ro ? '#cccccc' : '#ffffff') + ';');
        const left = document.createElement('span');
        left.textContent = item.label;
        const right = document.createElement('span');
        right.textContent = fmtVal(item);
        row.appendChild(left);
        row.appendChild(right);
        row.onclick = () => {
          itemIdx = i;
          if (!item.ro) triggerItem(item);
          else renderBios();
        };
        leftPane.appendChild(row);
      });
    }

    function closeBios(saved, bootFirst) {
      window.removeEventListener('keydown', onBiosKey);
      bios.remove();
      onExit(!!saved, bootFirst);
    }

    function onBiosKey(e) {
      const items = getItems(tabs[tabIdx]);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        tabIdx = (tabIdx + 1) % tabs.length;
        itemIdx = 0;
        renderBios();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        tabIdx = (tabIdx - 1 + tabs.length) % tabs.length;
        itemIdx = 0;
        renderBios();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        itemIdx = (itemIdx + 1) % items.length;
        renderBios();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        itemIdx = (itemIdx - 1 + items.length) % items.length;
        renderBios();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerItem(items[itemIdx]);
      } else if (e.key === 'F9') {
        e.preventDefault();
        cfg = { ...defaultCfg };
        renderBios();
      } else if (e.key === 'F10') {
        e.preventDefault();
        localStorage.setItem('wannaos_bios_config', JSON.stringify(cfg));
        closeBios(true, cfg.bootFirst);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeBios(false, cfg.bootFirst);
      }
    }

    renderBios();
    bodyArea.appendChild(leftPane);
    bodyArea.appendChild(rightPane);
    bios.appendChild(topBar);
    bios.appendChild(navBar);
    bios.appendChild(bodyArea);
    bios.appendChild(bottomBar);
    document.body.appendChild(bios);
    window.addEventListener('keydown', onBiosKey);
  }
  function showGrub() {
    if (document.getElementById('wannaos-grub-screen')) return;
    const grub = document.createElement('div');
    grub.id = 'wannaos-grub-screen';
    grub.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:2147483647',
      'background:#000', 'color:#ccc',
      'font-family:monospace', 'font-size:15px',
      'display:flex', 'flex-direction:column',
      'align-items:center', 'justify-content:center',
      'padding:24px', 'user-select:none'
    ].join(';');

    const options = [
      { id: 'recovery', label: 'WannaOS 2.0 (Recovery Mode - fix broken kernel)' },
      { id: 'restore',  label: 'Restore Previous WannaOS (linux-6.11.0-old)' },
      { id: 'retry',    label: 'Retry Kernel Update (linux-6.12.0-wannaos)' },
      { id: 'uefi',     label: 'UEFI Firmware Settings' }
    ];
    let idx = 0;

    const header = document.createElement('div');
    header.style.cssText = 'text-align:center;margin-bottom:18px;color:#fff;';
    header.innerHTML = 'GNU GRUB  version 2.12<br><span style="color:#ff4444;font-size:13px;">ERROR: Previous kernel update was interrupted!</span>';

    const box = document.createElement('div');
    box.style.cssText = 'width:680px;max-width:95vw;border:2px solid #888;padding:12px 0;background:#000;';

    const hint = document.createElement('div');
    hint.style.cssText = 'margin-top:16px;font-size:13px;color:#aaa;text-align:center;';
    hint.innerHTML = 'Use the ↑ and ↓ keys to select which entry is highlighted.<br>Press enter to boot the selected OS, `e\' to edit or `c\' for a command-line.';

    const logBox = document.createElement('pre');
    logBox.style.cssText = 'display:none;width:680px;max-width:95vw;margin-top:14px;color:#33ff66;font-size:13px;white-space:pre-wrap;';

    function renderMenu() {
      box.innerHTML = '';
      options.forEach((opt, i) => {
        const row = document.createElement('div');
        row.style.cssText = 'padding:6px 14px;cursor:pointer;' + (i === idx ? 'background:#ccc;color:#000;font-weight:bold;' : 'color:#ccc;');
        row.textContent = (i === idx ? '* ' : '  ') + opt.label;
        row.onclick = () => { idx = i; selectOption(opt.id); };
        box.appendChild(row);
      });
    }

    function selectOption(id) {
      if (id === 'uefi') {
        window.removeEventListener('keydown', onKey);
        grub.style.display = 'none';
        showAmiBios((saved, bootFirst) => {
          if (saved && bootFirst && bootFirst.includes('Recovery')) {
            grub.style.display = 'flex';
            selectOption('recovery');
            return;
          }
          if (saved && bootFirst && bootFirst.includes('Network')) {
            grub.style.display = 'flex';
            box.style.display = 'none';
            hint.style.display = 'none';
            logBox.style.display = 'block';
            logBox.textContent = 'Intel(R) Boot Agent GE v1.5.72\nPXE-E61: Media test failure, check cable\nPXE-M0F: Exiting Intel Boot Agent.\nReturning to GNU GRUB 2.12...';
            setTimeout(() => {
              logBox.style.display = 'none';
              box.style.display = 'block';
              hint.style.display = 'block';
              window.addEventListener('keydown', onKey);
            }, 2200);
            return;
          }
          grub.style.display = 'flex';
          window.addEventListener('keydown', onKey);
        });
        return;
      }

      window.removeEventListener('keydown', onKey);
      box.style.display = 'none';
      hint.style.display = 'none';
      logBox.style.display = 'block';

      if (id === 'recovery') {
        logBox.textContent = '[ OK ] Mounting root filesystem (ro -> rw)...\n[ OK ] Running dpkg --configure -a...\n[ OK ] Rebuilding initramfs for WannaOS 2.0...\n[ OK ] Repair complete! Booting to Desktop...';
        setTimeout(() => {
          localStorage.removeItem('wannaos_kernel_updating');
          location.reload();
        }, 2200);
      } else if (id === 'restore') {
        logBox.textContent = '[ OK ] Rolling back kernel to linux-6.11.0-old...\n[ OK ] Restoring previous snapshot...\n[ OK ] Rollback complete! Booting old WannaOS...';
        setTimeout(() => {
          localStorage.removeItem('wannaos_kernel_updating');
          location.reload();
        }, 2200);
      } else {
        logBox.textContent = 'Hit:1 http://deb.wannaos.org/wannaos stable InRelease\nGet:2 http://kernel.wannaos.org/linux-6.12 main amd64 Packages [148 MB]\nDownloading linux-image-6.12.0-wannaos-amd64 (estimated ~60s)...\n';
        const totalDl = 60;
        let dlSec = 0;
        const dlTimer = setInterval(() => {
          dlSec += 5;
          const pct = Math.min(100, Math.round((dlSec / totalDl) * 100));
          const mb = ((pct / 100) * 148).toFixed(1);
          logBox.textContent += `[${pct}%] Fetching linux-image-6.12.0-wannaos (${mb} MB / 148.0 MB) ...\n`;
          if (dlSec >= totalDl) {
            clearInterval(dlTimer);
            logBox.textContent += 'Fetched 148 MB in 60s\nSHA256 checksum verification PASSED (OK).\nRebooting into WannaOS Kernel Installer...';
            setTimeout(() => {
              localStorage.removeItem('wannaos_kernel_updating');
              location.reload();
            }, 1500);
          }
        }, 5000);
      }
    }

    function onKey(e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        idx = (idx - 1 + options.length) % options.length;
        renderMenu();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        idx = (idx + 1) % options.length;
        renderMenu();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        selectOption(options[idx].id);
      }
    }

    renderMenu();
    grub.appendChild(header);
    grub.appendChild(box);
    grub.appendChild(hint);
    grub.appendChild(logBox);
    document.body.appendChild(grub);
    window.addEventListener('keydown', onKey);
  }

  function showOemSplash(onDone) {
    if (document.getElementById('wannaos-oem-splash')) return;
    const splash = document.createElement('div');
    splash.id = 'wannaos-oem-splash';
    splash.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:2147483647',
      'background:#08080a', 'color:#f0f0f0',
      'font-family:"Segoe UI",system-ui,monospace',
      'display:flex', 'flex-direction:column',
      'align-items:center', 'justify-content:center',
      'padding:20px', 'user-select:none'
    ].join(';');

    const cores = navigator.hardwareConcurrency || 8;
    const memGB = navigator.deviceMemory || 16;
    const isInterrupted = localStorage.getItem('wannaos_kernel_updating') === '1';

    const tests = [
      { label: 'CPU Detection',     sub: cores + ' Logical Cores', status: 'PASS',  color: '#33ff66' },
      { label: 'Memory Detection',  sub: memGB + ' GB',            status: 'PASS',  color: '#33ff66' },
      { label: 'Storage Detection', sub: 'Virtual Disk',           status: 'PASS',  color: '#33ff66' },
      { label: 'Bootloader Check',  sub: 'GNU GRUB 2.12',          status: 'PASS',  color: '#33ff66' },
      { label: 'Kernel Integrity',  sub: 'Linux 6.12.0',           status: isInterrupted ? '[FAIL]' : 'PASS', color: isInterrupted ? '#ff3333' : '#33ff66' }
    ];

    const card = document.createElement('div');
    card.style.cssText = [
      'width:640px', 'max-width:94vw',
      'background:#0d0707', 'border:1px solid #551a1a',
      'border-radius:10px', 'padding:28px 32px',
      'box-shadow:0 0 40px rgba(255,42,42,0.18)'
    ].join(';');

    card.innerHTML = [
      '<div style="text-align:center;margin-bottom:22px;padding-bottom:16px;border-bottom:1px solid #2a1818;">',
      '  <div style="font-size:28px;font-weight:700;letter-spacing:3px;color:#ff3333;">WANNA CORP</div>',
      '  <div style="font-size:12px;letter-spacing:2px;color:#aaa;margin-top:4px;">UEFI SYSTEM DIAGNOSTICS</div>',
      '</div>',
      '<div style="font-size:12px;font-weight:700;letter-spacing:1.5px;color:#ff3333;margin-bottom:14px;">POWER-ON SELF TEST</div>',
      '<div id="post-rows" style="display:flex;flex-direction:column;gap:14px;"></div>',
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding-top:14px;border-top:1px solid #2a1818;font-size:11px;letter-spacing:1px;color:#888;">',
      '  <span id="post-footer">WANNA CORP FIRMWARE • RUNNING POST...</span>',
      '  <span>F2 / DEL: BIOS</span>',
      '</div>'
    ].join('');

    splash.appendChild(card);
    document.body.appendChild(splash);

    const rowsEl = card.querySelector('#post-rows');
    const footerEl = card.querySelector('#post-footer');
    const rowNodes = tests.map(t => {
      const r = document.createElement('div');
      r.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
      r.innerHTML = '<div><div style="font-size:14px;font-weight:600;color:#fff;">' + t.label + '</div><div style="font-size:12px;color:#888;">' + t.sub + '</div></div><div class="post-st" style="font-family:monospace;font-size:13px;font-weight:700;color:#666;">TESTING...</div>';
      rowsEl.appendChild(r);
      return r.querySelector('.post-st');
    });

    let enteredBios = false;
    let step = 0;
    let autoTimer = null;

    const postTimer = setInterval(() => {
      if (step < tests.length) {
        const st = rowNodes[step];
        st.textContent = tests[step].status;
        st.style.color = tests[step].color;
        step++;
      }
      if (step >= tests.length) {
        clearInterval(postTimer);
        if (isInterrupted) {
          if (footerEl) footerEl.textContent = 'WANNA CORP FIRMWARE • KERNEL INTEGRITY FAILED';
          const warn = document.createElement('div');
          warn.style.cssText = 'margin-top:16px;padding:12px 14px;background:#1f0505;border:1px solid #ff3333;border-radius:6px;font-family:monospace;font-size:13px;line-height:1.6;color:#ff5555;';
          warn.innerHTML = '<b>[FAIL] Kernel Integrity</b><br><span style="color:#ffbbbb;">Reason: Previous update interrupted!</span><br><br><span style="color:#ffcc00;">Entering WannaOS Recovery...</span>';
          rowsEl.parentNode.insertBefore(warn, footerEl.parentNode);
          autoTimer = setTimeout(() => finish(false), 1800);
        } else {
          if (footerEl) footerEl.textContent = 'WANNA CORP FIRMWARE • POST COMPLETE';
          autoTimer = setTimeout(() => finish(false), 1200);
        }
      }
    }, 450);

    function finish(goBios) {
      clearInterval(postTimer);
      if (autoTimer) clearTimeout(autoTimer);
      window.removeEventListener('keydown', onSplashKey);
      splash.remove();
      onDone(goBios);
    }

    function onSplashKey(e) {
      if (e.key === 'F2' || e.key === 'Delete' || e.key === 'Del') {
        e.preventDefault();
        if (!enteredBios) {
          enteredBios = true;
          finish(true);
        }
      }
    }

    window.addEventListener('keydown', onSplashKey);
  }

  function bootSequence() {
    showOemSplash((goBios) => {
      if (goBios) {
        showAmiBios((saved, bootFirst) => {
          showGrub();
        });
      } else {
        showGrub();
      }
    });
  }

  if (document.body) bootSequence();
  else window.addEventListener('DOMContentLoaded', bootSequence);
})();


// =========================
// WannaOS grub rescue> (triggered on new tab after sudo rm -rf / --no-preserve-root)
// =========================
(function () {
  if (localStorage.getItem('wannaos_destroyed') !== '1') return;

  function showGrubRescue() {
    if (document.getElementById('wannaos-grub-rescue')) return;
    const screen = document.createElement('div');
    screen.id = 'wannaos-grub-rescue';
    screen.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:2147483647',
      'background:#000', 'color:#e0e0e0',
      'font-family:"Courier New",monospace', 'font-size:15px',
      'padding:20px 24px', 'overflow:auto',
      'display:flex', 'flex-direction:column', 'gap:4px'
    ].join(';');

    const log = document.createElement('pre');
    log.style.cssText = 'margin:0;white-space:pre-wrap;line-height:1.45;';
    log.textContent =
      "error: file '/boot/grub/i386-pc/normal.mod' not found.\n" +
      "Entering rescue mode...\n";

    const inputRow = document.createElement('div');
    inputRow.style.cssText = 'display:flex;align-items:center;gap:6px;margin-top:4px;';
    const prompt = document.createElement('span');
    prompt.textContent = 'grub rescue>';
    prompt.style.color = '#fff';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    inp.style.cssText = 'flex:1;background:transparent;border:none;outline:none;color:#fff;font-family:inherit;font-size:15px;';

    inputRow.appendChild(prompt);
    inputRow.appendChild(inp);
    screen.appendChild(log);
    screen.appendChild(inputRow);
    document.body.appendChild(screen);
    inp.focus();
    screen.onclick = () => inp.focus();

    let state = { prefix: '', root: '', modLoaded: false };

    function append(text) {
      log.textContent += text + "\n";
      screen.scrollTop = screen.scrollHeight;
    }

    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const raw = inp.value.trim();
      inp.value = '';
      append('grub rescue> ' + raw);
      if (!raw) return;

      if (raw === 'ls') {
        append('(hd0) (hd0,gpt1) (hd0,gpt2)');
      } else if (raw === 'ls (hd0,gpt2)' || raw === 'ls (hd0,gpt2)/') {
        append('./ ../ lost+found/ boot/ etc/ home/ usr/ var/ bin/ sbin/ lib/');
      } else if (raw === 'set') {
        append('prefix=' + (state.prefix || '(none)'));
        append('root=' + (state.root || '(none)'));
      } else if (raw.startsWith('set prefix=')) {
        state.prefix = raw.slice('set prefix='.length).trim();
      } else if (raw.startsWith('set root=')) {
        state.root = raw.slice('set root='.length).trim();
      } else if (raw === 'insmod normal') {
        if (!state.prefix || !state.root) {
          append("error: unknown filesystem. Set prefix and root first (e.g. set root=(hd0,gpt2)).");
        } else {
          state.modLoaded = true;
          append('[ OK ] Loaded /boot/grub/i386-pc/normal.mod from ' + state.root);
        }
      } else if (raw === 'normal' || raw === 'recover') {
        if (raw === 'normal' && !state.modLoaded) {
          append("Unknown command 'normal'. Run 'insmod normal' first.");
        } else {
          append('[ OK ] Rebuilding rootfs snapshot and restoring WannaOS 2.0...');
          append('[ OK ] Booting WannaOS Desktop...');
          setTimeout(() => {
            localStorage.removeItem('wannaos_destroyed');
            localStorage.removeItem('wannaos_kernel_updating');
            location.reload();
          }, 1800);
        }
      } else if (raw === 'help') {
        append('Commands: ls, set, set prefix=(hd0,gpt2)/boot/grub, set root=(hd0,gpt2), insmod normal, normal');
      } else {
        append("Unknown command '" + raw.split(' ')[0] + "'. Type 'help' for recovery commands.");
      }
    });
  }

  if (document.body) showGrubRescue();
  else window.addEventListener('DOMContentLoaded', showGrubRescue);
})();


// =========================
// wannaos-total-failure-sim (Audited: GRUB 2.12 menu + Stateful Recovery + Leak-free listeners)
// =========================
(function () {
  const scenario = localStorage.getItem('wannaos_fail_scenario');
  if (!scenario) return;

  const STATE_KEY = 'wannaos_sim_state';
  const SCENARIO_DEFAULTS = {
    update:   { title: 'Interrupted Kernel Update',    fsOk: true,  binsOk: true,  kernelOk: false, initramfsOk: false, grubModOk: true,  grubCfgOk: true  },
    grub:     { title: 'Missing GRUB Modules',         fsOk: true,  binsOk: true,  kernelOk: true,  initramfsOk: true,  grubModOk: false, grubCfgOk: true  },
    binaries: { title: 'Missing System Binaries',      fsOk: false, binsOk: false, kernelOk: false, initramfsOk: false, grubModOk: false, grubCfgOk: false },
    config:   { title: 'Corrupted Boot Configuration', fsOk: true,  binsOk: true,  kernelOk: true,  initramfsOk: true,  grubModOk: true,  grubCfgOk: false },
    recovery: { title: 'Failed Recovery Attempt',      fsOk: true,  binsOk: true,  kernelOk: false, initramfsOk: false, grubModOk: true,  grubCfgOk: true  }
  };

  function loadState() {
    const base = { ...(SCENARIO_DEFAULTS[scenario] || SCENARIO_DEFAULTS.binaries), scenario };
    try {
      const saved = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
      if (saved && saved.scenario === scenario) return { ...base, ...saved };
    } catch (_) {}
    return base;
  }

  let simState = loadState();
  function saveState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(simState));
  }

  function resetAllAndReload() {
    localStorage.removeItem('wannaos_fail_scenario');
    localStorage.removeItem('wannaos_destroyed');
    localStorage.removeItem('wannaos_kernel_updating');
    localStorage.removeItem('wannaos_recovery_failed');
    localStorage.removeItem(STATE_KEY);
    location.reload();
  }

  // Cleanup toàn bộ listener cũ trước khi mở màn mới (chống leak)
  let activeCleanup = null;
  function clearActive() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function showPost(onDone) {
    clearActive();
    const el = document.createElement('div');
    el.id = 'wannaos-total-failure-post';
    el.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#08080a;color:#f0f0f0;font-family:monospace;display:flex;align-items:center;justify-content:center;padding:20px;user-select:none;';

    const cores = navigator.hardwareConcurrency || 8;
    const memGB = navigator.deviceMemory || 16;
    const checks = [
      { name: 'CPU Detection',     sub: cores + ' Logical Cores', st: 'PASS', color: '#33ff66' },
      { name: 'Memory Detection',  sub: memGB + ' GB',            st: 'PASS', color: '#33ff66' },
      { name: 'Storage Detection', sub: 'Virtual Disk (hd0)',     st: simState.fsOk && simState.binsOk ? 'PASS' : 'DEGRADED', color: simState.fsOk && simState.binsOk ? '#33ff66' : '#ffcc00' },
      { name: 'Bootloader Check',  sub: 'GNU GRUB 2.12',          st: simState.grubModOk && simState.grubCfgOk ? 'PASS' : '[FAIL]', color: simState.grubModOk && simState.grubCfgOk ? '#33ff66' : '#ff3333' },
      { name: 'Kernel Integrity',  sub: 'Linux 6.12.0-wannaos',   st: simState.kernelOk && simState.initramfsOk ? 'PASS' : '[FAIL]', color: simState.kernelOk && simState.initramfsOk ? '#33ff66' : '#ff3333' }
    ];

    const card = document.createElement('div');
    card.style.cssText = 'width:640px;max-width:95vw;background:#0d0707;border:1px solid #551a1a;border-radius:10px;padding:24px 28px;box-shadow:0 0 36px rgba(255,42,42,0.18);';
    card.innerHTML =
      '<div style="text-align:center;border-bottom:1px solid #2a1818;padding-bottom:14px;margin-bottom:16px;">' +
      '<div style="font-size:24px;font-weight:700;letter-spacing:3px;color:#ff3333;">WANNA CORP</div>' +
      '<div style="font-size:11px;letter-spacing:2px;color:#aaa;margin-top:4px;">UEFI SYSTEM DIAGNOSTICS — ' + simState.title.toUpperCase() + '</div>' +
      '</div>' +
      '<div id="tf-rows" style="display:flex;flex-direction:column;gap:12px;"></div>' +
      '<div id="tf-warn" style="display:none;margin-top:16px;padding:10px 12px;background:#1f0505;border:1px solid #ff3333;border-radius:6px;font-size:12px;color:#ff6666;line-height:1.6;">' +
      '<b>SYSTEM FAILURE DETECTED</b><br>' +
      (!simState.grubModOk ? 'GRUB normal.mod not found' : (!simState.grubCfgOk ? 'Corrupted /boot/grub/grub.cfg' : 'Critical kernel/system check failed')) +
      '<br><span style="color:#ffcc00;">Entering GRUB Rescue Mode...</span></div>';

    el.appendChild(card);
    document.body.appendChild(el);

    const rowsEl = card.querySelector('#tf-rows');
    const warnEl = card.querySelector('#tf-warn');
    const nodes = checks.map(c => {
      const r = document.createElement('div');
      r.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
      r.innerHTML = '<div><b style="color:#fff;">' + c.name + '</b><div style="font-size:11px;color:#888;">' + c.sub + '</div></div><span class="st" style="color:#666;font-weight:700;">TESTING...</span>';
      rowsEl.appendChild(r);
      return r.querySelector('.st');
    });

    let i = 0;
    let nextTimer = null;
    const t = setInterval(() => {
      if (i < checks.length) {
        nodes[i].textContent = checks[i].st;
        nodes[i].style.color = checks[i].color;
        i++;
      } else {
        clearInterval(t);
        warnEl.style.display = 'block';
        nextTimer = setTimeout(() => { el.remove(); onDone(); }, 1600);
      }
    }, 300);

    activeCleanup = () => {
      clearInterval(t);
      if (nextTimer) clearTimeout(nextTimer);
      el.remove();
    };
  }

  // (1) Menu GNU GRUB 2.12 thật khi gõ `normal` từ `grub rescue>`
  function showGrubMenu() {
    clearActive();
    const grub = document.createElement('div');
    grub.id = 'wannaos-tf-grub-menu';
    grub.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#ccc;font-family:monospace;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;user-select:none;';

    const options = [
      { id: 'boot',     label: 'WannaOS 2.0 (linux-6.12.0-wannaos)' },
      { id: 'recovery', label: 'WannaOS 2.0 (Emergency Recovery Mode)' },
      { id: 'rescue',   label: 'GRUB Rescue Shell (grub rescue>)' }
    ];
    let idx = 0;

    const header = document.createElement('div');
    header.style.cssText = 'text-align:center;margin-bottom:16px;color:#fff;';
    header.innerHTML = 'GNU GRUB  version 2.12<br><span style="color:#ffcc00;font-size:12px;">Scenario: ' + simState.title + '</span>';

    const box = document.createElement('div');
    box.style.cssText = 'width:620px;max-width:95vw;border:2px solid #888;padding:10px 0;background:#000;';

    const msg = document.createElement('pre');
    msg.style.cssText = 'width:620px;max-width:95vw;margin-top:12px;color:#ff6666;font-size:13px;white-space:pre-wrap;';

    function render() {
      box.innerHTML = '';
      options.forEach((opt, i) => {
        const row = document.createElement('div');
        row.style.cssText = 'padding:6px 14px;cursor:pointer;' + (i === idx ? 'background:#ccc;color:#000;font-weight:700;' : 'color:#ccc;');
        row.textContent = (i === idx ? '* ' : '  ') + opt.label;
        row.onclick = () => { idx = i; choose(opt.id); };
        box.appendChild(row);
      });
    }

    function choose(id) {
      if (id === 'recovery') {
        showEmergencyRecovery();
      } else if (id === 'rescue') {
        showRescue();
      } else {
        // Validate trước khi boot vào Desktop
        const missing = [];
        if (!simState.fsOk) missing.push('filesystem');
        if (!simState.binsOk) missing.push('/bin /usr/bin /usr/lib /etc');
        if (!simState.kernelOk) missing.push('kernel');
        if (!simState.initramfsOk) missing.push('initramfs');
        if (!simState.grubModOk) missing.push('normal.mod');
        if (!simState.grubCfgOk) missing.push('grub.cfg');
        if (missing.length > 0) {
          msg.style.color = '#ff5555';
          msg.textContent = 'Boot failed! Missing/unrepaired: ' + missing.join(', ') + '.\nSelect Emergency Recovery Mode to repair.';

        } else {
          msg.style.color = '#33ff66';
          msg.textContent = '[ OK ] All integrity checks passed. Booting WannaOS 2.0 Desktop...';
          setTimeout(resetAllAndReload, 1000);
        }
      }
    }

    function onKey(e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); idx = (idx - 1 + options.length) % options.length; render(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); idx = (idx + 1) % options.length; render(); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(options[idx].id); }
    }

    render();
    grub.appendChild(header);
    grub.appendChild(box);
    grub.appendChild(msg);
    document.body.appendChild(grub);
    window.addEventListener('keydown', onKey);

    activeCleanup = () => {
      window.removeEventListener('keydown', onKey);
      grub.remove();
    };
  }

  // (3) & (4) Emergency Recovery stateful + validate khi Reboot
  function showEmergencyRecovery() {
    clearActive();
    const rec = document.createElement('div');
    rec.id = 'wannaos-emergency-recovery';
    rec.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#050508;color:#e0e0e0;font-family:monospace;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;';

    const items = [
      { id: 'restore',   label: 'Restore Previous WannaOS (linux-6.11.0-old)' },
      { id: 'reinstall', label: 'Reinstall Kernel (linux-image-6.12.0-wannaos)' },
      { id: 'initramfs', label: 'Rebuild Initramfs' },
      { id: 'grub',      label: 'Repair GRUB (/boot/grub)' },
      { id: 'fsck',      label: 'Verify filesystem integrity (fsck -f /dev/vda2)' },
      { id: 'grubmenu',  label: 'Return to GNU GRUB 2.12 Menu' },
      { id: 'reboot',    label: 'Reboot' }
    ];
    let idx = 0;

    const title = document.createElement('div');
    title.style.cssText = 'font-size:18px;font-weight:700;color:#ff4444;margin-bottom:8px;';
    title.textContent = 'WannaOS 2.0 — Emergency Recovery Environment';

    const statusBar = document.createElement('div');
    statusBar.style.cssText = 'font-size:12px;color:#bbb;margin-bottom:10px;';

    const menu = document.createElement('div');
    menu.style.cssText = 'width:640px;max-width:95vw;border:1px solid #555;background:#0c0c10;padding:8px 0;';

    const log = document.createElement('pre');
    log.style.cssText = 'width:640px;max-width:95vw;height:145px;overflow:auto;margin-top:12px;padding:10px;border:1px solid #333;background:#000;color:#33ff66;font-size:12px;white-space:pre-wrap;';
    log.textContent = 'Scenario: ' + simState.title + '\nUse ↑/↓ + Enter (or click) to run repairs.\n';

    const resetBtn = document.createElement('button');
    resetBtn.textContent = 'Reset Simulation State';
    resetBtn.style.cssText = 'margin-top:10px;padding:6px 14px;background:#3a1010;color:#ff8888;border:1px solid #ff4444;border-radius:4px;cursor:pointer;font-family:monospace;';
    resetBtn.onclick = resetAllAndReload;

    function isDone(id) {
      if (id === 'fsck') return simState.fsOk && simState.binsOk;
      if (id === 'reinstall') return simState.kernelOk;
      if (id === 'initramfs') return simState.initramfsOk;
      if (id === 'grub') return simState.grubModOk && simState.grubCfgOk;
      if (id === 'restore') return simState.fsOk && simState.binsOk && simState.kernelOk && simState.initramfsOk && simState.grubModOk && simState.grubCfgOk;
      return false;
    }

    function updateStatus() {
      const f = (ok) => ok ? '<span style="color:#33ff66;">OK</span>' : '<span style="color:#ff4444;">FAIL</span>';
      statusBar.innerHTML =
        'FS:' + f(simState.fsOk && simState.binsOk) +
        '  Kernel:' + f(simState.kernelOk) +
        '  Initramfs:' + f(simState.initramfsOk) +
        '  GRUB mod:' + f(simState.grubModOk) +
        '  grub.cfg:' + f(simState.grubCfgOk);
    }

    function renderMenu() {
      updateStatus();
      menu.innerHTML = '';
      items.forEach((it, i) => {
        const row = document.createElement('div');
        row.style.cssText = 'padding:6px 14px;cursor:pointer;' + (i === idx ? 'background:#ff3333;color:#fff;font-weight:700;' : 'color:#ddd;');
        row.textContent = (isDone(it.id) ? '[OK] ' : '     ') + it.label;
        row.onclick = () => { idx = i; runAction(it.id); };
        menu.appendChild(row);
      });
    }

    function runAction(id) {
      if (id === 'grubmenu') {
        showGrubMenu();
        return;
      }
      if (id === 'reboot') {
        const missing = [];
        if (!simState.fsOk) missing.push('filesystem');
        if (!simState.binsOk) missing.push('system binaries');
        if (!simState.kernelOk) missing.push('kernel');
        if (!simState.initramfsOk) missing.push('initramfs');
        if (!simState.grubModOk) missing.push('normal.mod');
        if (!simState.grubCfgOk) missing.push('grub.cfg');
        if (missing.length > 0) {
          log.textContent += '\n[FAIL] Reboot blocked — still broken: ' + missing.join(', ') + '\n';
        } else {
          log.textContent += '\n[ OK ] Validation passed! Rebooting WannaOS 2.0 Desktop...\n';
          setTimeout(resetAllAndReload, 1000);
        }
        log.scrollTop = log.scrollHeight;
        return;
      }
      if (scenario === 'recovery' && id === 'reinstall' && localStorage.getItem('wannaos_recovery_failed') !== '1') {
        localStorage.setItem('wannaos_recovery_failed', '1');
        log.textContent += '\n[FAIL] Reinstall Kernel failed: dpkg lock corrupted!\nUse "Restore Previous WannaOS" or "Verify filesystem integrity".\n';

        log.scrollTop = log.scrollHeight;
        return;
      }
      if (id === 'restore') {
        simState.fsOk = true; simState.binsOk = true; simState.kernelOk = true;
        simState.initramfsOk = true; simState.grubModOk = true; simState.grubCfgOk = true;
        log.textContent += '\n[ OK ] Snapshot restored: WannaOS 2.0 (linux-6.11.0-old)';
      } else if (id === 'reinstall') {
        simState.kernelOk = true;
        log.textContent += '\n[ OK ] Installed linux-image-6.12.0-wannaos-amd64 (SHA-256 verified)';
      } else if (id === 'initramfs') {
        simState.initramfsOk = true;
        log.textContent += '\n[ OK ] update-initramfs: Generating /boot/initrd.img-6.12.0-wannaos';
      } else if (id === 'grub') {
        simState.grubModOk = true; simState.grubCfgOk = true;
        log.textContent += '\n[ OK ] grub-install /dev/vda && update-grub (normal.mod & grub.cfg restored)';
      } else if (id === 'fsck') {
        simState.fsOk = true; simState.binsOk = true;
        log.textContent += '\n[ OK ] /dev/vda2: clean, critical binaries verified/restored';
      }
      saveState();
      log.scrollTop = log.scrollHeight;
      renderMenu();
    }

    function onKey(e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); idx = (idx - 1 + items.length) % items.length; renderMenu(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); idx = (idx + 1) % items.length; renderMenu(); }
      else if (e.key === 'Enter') { e.preventDefault(); runAction(items[idx].id); }
    }

    renderMenu();
    rec.appendChild(title);
    rec.appendChild(statusBar);
    rec.appendChild(menu);
    rec.appendChild(log);
    rec.appendChild(resetBtn);
    document.body.appendChild(rec);
    window.addEventListener('keydown', onKey);

    activeCleanup = () => {
      window.removeEventListener('keydown', onKey);
      rec.remove();
    };
  }

  // (2) Phân biệt rõ missing normal.mod vs corrupted grub.cfg
  function showRescue() {
    clearActive();
    const scr = document.createElement('div');
    scr.id = 'wannaos-total-failure-rescue';
    scr.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#e0e0e0;font-family:monospace;font-size:14px;padding:20px 24px;overflow:auto;display:flex;flex-direction:column;';

    const pre = document.createElement('pre');
    pre.style.cssText = 'margin:0;white-space:pre-wrap;line-height:1.45;';
    let headerErr = "error: file '/boot/grub/i386-pc/normal.mod' not found.\n";
    if (simState.grubModOk && !simState.grubCfgOk) {
      headerErr = "error: invalid syntax in '/boot/grub/grub.cfg'.\n";
    } else if (simState.grubModOk && simState.grubCfgOk && !simState.kernelOk) {
      headerErr = "error: kernel '/boot/vmlinuz-6.12.0-wannaos' failed integrity check.\n";
    }
    pre.textContent =
      "SYSTEM DESTROYED\n" +
      headerErr +
      "Entering rescue mode... (type 'help' or 'recovery')\n";

    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;margin-top:6px;align-items:center;';
    const inp = document.createElement('input');
    inp.style.cssText = 'flex:1;background:transparent;border:none;outline:none;color:#fff;font-family:inherit;font-size:14px;';
    row.innerHTML = '<span style="color:#fff;">grub rescue&gt;</span>';
    row.appendChild(inp);

    scr.appendChild(pre);
    scr.appendChild(row);
    document.body.appendChild(scr);
    inp.focus();
    const onScrClick = () => inp.focus();
    scr.addEventListener('click', onScrClick);

    let st = { prefix: '', root: '', mod: false };
    function out(msg) { pre.textContent += msg + "\n"; scr.scrollTop = scr.scrollHeight; }

    function onInpKey(e) {
      if (e.key !== 'Enter') return;
      const cmd = inp.value.trim();
      inp.value = '';
      out('grub rescue> ' + cmd);
      if (!cmd) return;
      if (cmd === 'ls') out('(hd0) (hd0,gpt1) (hd0,gpt2)');
      else if (cmd === 'ls (hd0,gpt2)' || cmd === 'ls (hd0,gpt2)/') {
        out(simState.binsOk ? './ ../ boot/ etc/ usr/ bin/ lib/ home/' : './ ../ lost+found/ (critical dirs missing!)');
      } else if (cmd === 'set') {
        out('prefix=' + (st.prefix || '(none)'));
        out('root=' + (st.root || '(none)'));
      } else if (cmd.startsWith('set prefix=')) st.prefix = cmd.slice(11).trim();
      else if (cmd.startsWith('set root=')) st.root = cmd.slice(9).trim();
      else if (cmd === 'insmod normal') {
        if (!st.root || !st.prefix) {
          out("error: unknown filesystem. Set root & prefix first.");
        } else if (!simState.grubModOk) {
          out("error: file '" + st.prefix + "/i386-pc/normal.mod' not found. Type 'recovery' to repair GRUB.");
        } else {
          st.mod = true;
          out("[ OK ] Module 'normal' loaded from " + st.prefix + ".");
        }
      } else if (cmd === 'normal') {
        if (!st.mod) {
          out("Unknown command 'normal'. Load module with 'insmod normal' or type 'recovery'.");
        } else if (!simState.grubCfgOk) {
          out("error: '/boot/grub/grub.cfg' is corrupted. Type 'recovery' to regenerate boot config.");
        } else {
          showGrubMenu();
        }
      } else if (cmd === 'recovery') {
        showEmergencyRecovery();
      } else if (cmd === 'reset') {
        resetAllAndReload();
      } else if (cmd === 'help') {
        out('Commands: ls, set, set root=(hd0,gpt2), set prefix=(hd0,gpt2)/boot/grub, insmod normal, normal, recovery, reset');
      } else {
        out("Unknown command '" + cmd.split(' ')[0] + "'.");
      }
    }
    inp.addEventListener('keydown', onInpKey);

    activeCleanup = () => {
      scr.removeEventListener('click', onScrClick);
      inp.removeEventListener('keydown', onInpKey);
      scr.remove();
    };
  }

  function start() { showPost(showRescue); }
  if (document.body) start();
  else window.addEventListener('DOMContentLoaded', start);
})();
