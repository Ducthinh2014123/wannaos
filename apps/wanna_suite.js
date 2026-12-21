/**
 * WannaOS 2.0 — App Suite & Launcher (Isolated in extension localStorage)
 */
(function () {
  const PIN_KEY = 'wannaos_pinned_apps';
  const RECENT_KEY = 'wannaos_recent_apps';

  function getPinned() {
    try { return JSON.parse(localStorage.getItem(PIN_KEY) || '["terminal","wannaedit","calc"]'); }
    catch (_) { return ['terminal', 'wannaedit', 'calc']; }
  }
  function togglePin(id) {
    const list = getPinned();
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    localStorage.setItem(PIN_KEY, JSON.stringify(list));
  }
  function pushRecent(id) {
    try {
      let list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      list = [id, ...list.filter(x => x !== id)].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  // ---- App 1: WannaEdit ----
  window.WannaEdit = {
    open() {
      pushRecent('wannaedit');
      const el = document.createElement('div');
      el.style.cssText = 'display:flex;flex-direction:column;height:100%;background:#121216;color:#f0f0f0;font-family:monospace;';
      const saved = localStorage.getItem('wannaos_edit_buf') || '// WannaEdit — TXT, JSON, HTML, JS\n';
      el.innerHTML =
        '<div style="display:flex;gap:8px;padding:6px 10px;background:#1d1d24;border-bottom:1px solid #333;align-items:center;">' +
        '  <select id="we-mode" style="background:#111;color:#fff;border:1px solid #444;padding:2px 6px;">' +
        '    <option>TXT</option><option>JSON</option><option>HTML</option><option>JS</option>' +
        '  </select>' +
        '  <button id="we-save" style="background:#ff2a2a;color:#fff;border:none;padding:3px 10px;border-radius:3px;cursor:pointer;">Save</button>' +
        '  <span id="we-st" style="font-size:11px;color:#888;">Ready</span>' +
        '</div>' +
        '<textarea id="we-ta" spellcheck="false" style="flex:1;background:#0d0d11;color:#e8e8e8;border:none;outline:none;padding:10px;font-family:monospace;font-size:13px;resize:none;"></textarea>';
      el.querySelector('#we-ta').value = saved;
      el.querySelector('#we-save').onclick = () => {
        localStorage.setItem('wannaos_edit_buf', el.querySelector('#we-ta').value);
        el.querySelector('#we-st').textContent = 'Saved to WannaOS localStorage';
      };
      WannaWM.open({ id: 'wannaedit', title: '📝 WannaEdit', icon: '📝', width: 640, height: 420, mount: el });
    }
  };

  // ---- App 2: Calculator ----
  window.WannaCalc = {
    open() {
      pushRecent('calc');
      const el = document.createElement('div');
      el.style.cssText = 'display:flex;flex-direction:column;height:100%;background:#16161b;color:#fff;padding:10px;gap:8px;font-family:monospace;';
      const disp = document.createElement('input');
      disp.readOnly = true;
      disp.value = '0';
      disp.style.cssText = 'width:100%;box-sizing:border-box;padding:10px;font-size:20px;text-align:right;background:#0a0a0e;color:#33ff66;border:1px solid #333;border-radius:4px;';
      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;flex:1;';
      const keys = ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','C','(' ,')','sqrt'];
      let expr = '';
      keys.forEach(k => {
        const b = document.createElement('button');
        b.textContent = k;
        b.style.cssText = 'background:' + (k === '=' ? '#ff2a2a' : '#262630') + ';color:#fff;border:1px solid #383844;border-radius:4px;font-size:15px;cursor:pointer;';
        b.onclick = () => {
          if (k === 'C') { expr = ''; disp.value = '0'; }
          else if (k === 'sqrt') {
            try { expr = String(Math.sqrt(Function('"use strict";return(' + (expr || 0) + ')')())); disp.value = expr; }
            catch (_) { disp.value = 'Error'; expr = ''; }
          } else if (k === '=') {
            try { expr = String(Function('"use strict";return(' + expr + ')')()); disp.value = expr; }
            catch (_) { disp.value = 'Error'; expr = ''; }
          } else { expr += k; disp.value = expr; }
        };
        grid.appendChild(b);
      });
      el.appendChild(disp);
      el.appendChild(grid);
      WannaWM.open({ id: 'calc', title: '🧮 Calculator', icon: '🧮', width: 300, height: 360, mount: el });
    }
  };

  // ---- App 3: WannaLogs ----
  window.WannaLogs = {
    open() {
      pushRecent('wannalogs');
      const el = document.createElement('pre');
      el.style.cssText = 'margin:0;padding:12px;height:100%;overflow:auto;background:#08080b;color:#33ff66;font-family:monospace;font-size:12px;white-space:pre-wrap;';
      el.textContent = [
        '[ OK ] WannaOS 2.0 Firmware booted',
        'kernel_updating=' + (localStorage.getItem('wannaos_kernel_updating') || '0'),
        'destroyed=' + (localStorage.getItem('wannaos_destroyed') || '0'),
        'fail_scenario=' + (localStorage.getItem('wannaos_fail_scenario') || 'none'),
        'bios_config=' + (localStorage.getItem('wannaos_bios_config') || '{}'),
        'sim_state=' + (localStorage.getItem('wannaos_sim_state') || '{}')
      ].join('\n');
      WannaWM.open({ id: 'wannalogs', title: '📜 WannaLogs', icon: '📜', width: 580, height: 360, mount: el });
    }
  };

  // ---- Registry cho App Launcher ----
  const CATALOG = [
    { id: 'terminal',  name: 'WannaTerminal', cat: 'System',      icon: '💻', run: () => window.WannaTerminal?.open() },
    { id: 'wannaedit', name: 'WannaEdit',     cat: 'Development', icon: '📝', run: () => window.WannaEdit.open() },
    { id: 'calc',      name: 'Calculator',    cat: 'Utilities',   icon: '🧮', run: () => window.WannaCalc.open() },
    { id: 'wannalogs', name: 'WannaLogs',     cat: 'System',      icon: '📜', run: () => window.WannaLogs.open() },
    { id: 'browser',      name: 'WannaBrowser',  cat: 'Internet',    icon: '🌐', run: () => window.WannaBrowser?.open('https://duckduckgo.com') },
    { id: 'wannafiles',   name: 'WannaFiles',    cat: 'Utilities',   icon: '📁', run: () => window.WannaFiles.open() },
    { id: 'diskanalyzer', name: 'Disk Analyzer', cat: 'System',      icon: '💽', run: () => window.WannaDiskAnalyzer.open() },
    { id: 'wannastore',   name: 'WannaStore',    cat: 'System',      icon: '🛍️', run: () => window.WannaStore.open() },
    { id: 'settings',     name: 'Settings',      cat: 'System',      icon: '⚙️', run: () => window.WannaSettings.open() },
    { id: 'screenshot',   name: 'Screenshot',    cat: 'Utilities',   icon: '📸', run: () => window.WannaScreenshot.open() },
    { id: 'wannapython',  name: 'WannaPython',   cat: 'Development', icon: '🐍', run: () => window.WannaPython.open() }
  ];

  // ---- App Launcher (mở bằng phím Super/Meta hoặc gọi WannaLauncher.toggle()) ----
  window.WannaLauncher = {
    toggle() {
      const old = document.getElementById('wannaos-launcher');
      if (old) { old.remove(); return; }
      const box = document.createElement('div');
      box.id = 'wannaos-launcher';
      box.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(8,8,12,0.88);backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;padding-top:64px;font-family:"Segoe UI",system-ui,sans-serif;color:#fff;';
      box.innerHTML =
        '<input id="wl-search" placeholder="Search apps (Esc to close)..." style="width:420px;max-width:90vw;padding:10px 14px;border-radius:8px;border:1px solid #ff2a2a;background:#14141a;color:#fff;font-size:15px;outline:none;">' +
        '<div id="wl-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:14px;width:680px;max-width:92vw;margin-top:24px;"></div>';
      document.body.appendChild(box);
      const inp = box.querySelector('#wl-search');
      const grid = box.querySelector('#wl-grid');

      function render(q) {
        const kw = (q || '').toLowerCase();
        const pinned = getPinned();
        grid.innerHTML = '';
        CATALOG.filter(a => a.name.toLowerCase().includes(kw) || a.cat.toLowerCase().includes(kw)).forEach(app => {
          const card = document.createElement('div');
          card.style.cssText = 'background:#1b1b24;border:1px solid #2e2e3c;border-radius:8px;padding:14px 10px;text-align:center;cursor:pointer;';
          card.innerHTML =
            '<div style="font-size:28px;">' + app.icon + '</div>' +
            '<div style="font-size:13px;font-weight:600;margin-top:6px;">' + app.name + '</div>' +
            '<div style="font-size:11px;color:#999;">' + app.cat + (pinned.includes(app.id) ? ' • 📌' : '') + '</div>';
          card.onclick = () => { box.remove(); app.run(); };
          card.oncontextmenu = (e) => { e.preventDefault(); togglePin(app.id); render(inp.value); };
          grid.appendChild(card);
        });
      }
      render('');
      inp.focus();
      inp.oninput = () => render(inp.value);
      box.onclick = (e) => { if (e.target === box) box.remove(); };
    }
  };

  // ---- App 4: WannaFiles (Home, Documents, Downloads, Trash ảo) ----
  const VFS_KEY = 'wannaos_vfs_v2';
  const DEFAULT_VFS = {
    Home: [
      { name: 'readme.txt', size: 1.2, content: 'Welcome to WannaOS 2.0 File Manager!\nAll files live inside extension localStorage.' },
      { name: 'notes.json', size: 0.8, content: '{\n  "os": "WannaOS 2.0",\n  "mode": "sandbox"\n}' }
    ],
    Documents: [
      { name: 'wanna_plan.txt', size: 2.4, content: 'Roadmap:\n- Batch 1: Launcher, WannaEdit, Calc, Logs\n- Batch 2: WannaFiles, Disk Analyzer' }
    ],
    Downloads: [
      { name: 'linux-image-6.12.0-wannaos.deb', size: 148.0, content: '[Binary simulation package - SHA256 verified]' }
    ],
    Trash: []
  };

  function loadVfs() {
    try { return JSON.parse(localStorage.getItem(VFS_KEY) || 'null') || JSON.parse(JSON.stringify(DEFAULT_VFS)); }
    catch (_) { return JSON.parse(JSON.stringify(DEFAULT_VFS)); }
  }
  function saveVfs(vfs) {
    localStorage.setItem(VFS_KEY, JSON.stringify(vfs));
  }

  window.WannaFiles = {
    open() {
      pushRecent('wannafiles');
      let vfs = loadVfs();
      let curDir = 'Home';

      const el = document.createElement('div');
      el.style.cssText = 'display:flex;height:100%;background:#121216;color:#f0f0f0;font-family:"Segoe UI",system-ui,monospace;font-size:13px;';

      const sidebar = document.createElement('div');
      sidebar.style.cssText = 'width:140px;background:#181820;border-right:1px solid #2e2e3a;padding:8px;display:flex;flex-direction:column;gap:4px;';

      const main = document.createElement('div');
      main.style.cssText = 'flex:1;display:flex;flex-direction:column;overflow:hidden;';

      const toolbar = document.createElement('div');
      toolbar.style.cssText = 'display:flex;gap:8px;align-items:center;padding:6px 10px;background:#1d1d26;border-bottom:1px solid #2e2e3a;';

      const listEl = document.createElement('div');
      listEl.style.cssText = 'flex:1;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:6px;';

      function render() {
        sidebar.innerHTML = '';
        ['Home', 'Documents', 'Downloads', 'Trash'].forEach(dir => {
          const b = document.createElement('button');
          b.textContent = (dir === 'Trash' ? '🗑️ ' : '📂 ') + dir + ' (' + (vfs[dir]?.length || 0) + ')';
          b.style.cssText = 'text-align:left;padding:6px 8px;border:none;border-radius:4px;cursor:pointer;font-size:12px;' +
            (dir === curDir ? 'background:#ff2a2a;color:#fff;font-weight:700;' : 'background:transparent;color:#ccc;');
          b.onclick = () => { curDir = dir; render(); };
          sidebar.appendChild(b);
        });

        toolbar.innerHTML = '<b style="flex:1;">/ ' + curDir + '</b>';
        if (curDir !== 'Trash') {
          const addBtn = document.createElement('button');
          addBtn.textContent = '+ New File';
          addBtn.style.cssText = 'background:#2e7d32;color:#fff;border:none;padding:3px 10px;border-radius:3px;cursor:pointer;font-size:12px;';
          addBtn.onclick = () => {
            const name = prompt('Enter file name (e.g. test.txt):');
            if (!name || !name.trim()) return;
            vfs[curDir].push({ name: name.trim(), size: 0.4, content: '' });
            saveVfs(vfs);
            render();
          };
          toolbar.appendChild(addBtn);
        } else {
          const emptyBtn = document.createElement('button');
          emptyBtn.textContent = 'Empty Trash';
          emptyBtn.style.cssText = 'background:#c62828;color:#fff;border:none;padding:3px 10px;border-radius:3px;cursor:pointer;font-size:12px;';
          emptyBtn.onclick = () => { vfs.Trash = []; saveVfs(vfs); render(); };
          toolbar.appendChild(emptyBtn);
        }

        listEl.innerHTML = '';
        const items = vfs[curDir] || [];
        if (!items.length) {
          listEl.innerHTML = '<div style="color:#777;padding:12px;">Folder is empty.</div>';
          return;
        }
        items.forEach((f, idx) => {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:6px 10px;background:#1a1a22;border:1px solid #2b2b36;border-radius:4px;';
          const title = document.createElement('span');
          title.style.cssText = 'flex:1;cursor:pointer;';
          title.textContent = '📄 ' + f.name + '  (' + f.size + ' MB)';
          title.onclick = () => {
            localStorage.setItem('wannaos_edit_buf', f.content || '');
            if (window.WannaEdit) window.WannaEdit.open();
          };
          row.appendChild(title);

          if (curDir === 'Trash') {
            const res = document.createElement('button');
            res.textContent = 'Restore';
            res.style.cssText = 'background:#1976d2;color:#fff;border:none;padding:2px 8px;border-radius:3px;cursor:pointer;font-size:11px;';
            res.onclick = () => {
              vfs.Trash.splice(idx, 1);
              vfs.Home.push(f);
              saveVfs(vfs);
              render();
            };
            row.appendChild(res);
          } else {
            const del = document.createElement('button');
            del.textContent = 'Delete';
            del.style.cssText = 'background:#b71c1c;color:#fff;border:none;padding:2px 8px;border-radius:3px;cursor:pointer;font-size:11px;';
            del.onclick = () => {
              vfs[curDir].splice(idx, 1);
              vfs.Trash.push(f);
              saveVfs(vfs);
              render();
            };
            row.appendChild(del);
          }
          listEl.appendChild(row);
        });
      }

      main.appendChild(toolbar);
      main.appendChild(listEl);
      el.appendChild(sidebar);
      el.appendChild(main);
      render();
      WannaWM.open({ id: 'wannafiles', title: '📁 WannaFiles', icon: '📁', width: 640, height: 400, mount: el });
    }
  };

  // ---- App 5: Disk Analyzer (Phân vùng & dung lượng ổ đĩa giả lập) ----
  window.WannaDiskAnalyzer = {
    open() {
      pushRecent('diskanalyzer');
      const vfs = loadVfs();
      const vfsSize = Object.values(vfs).flat().reduce((s, f) => s + (Number(f.size) || 0), 0);

      const parts = [
        { mount: '/ (rootfs)',   used: 8.4,  total: 32.0, color: '#ff3333' },
        { mount: '/boot/efi',    used: 0.3,  total: 1.0,  color: '#ffcc00' },
        { mount: '/usr',         used: 4.1,  total: 12.0, color: '#42a5f5' },
        { mount: '/home',        used: +(1.2 + vfsSize / 1024).toFixed(2), total: 20.0, color: '#33ff66' },
        { mount: '/var/cache',   used: 1.8,  total: 8.0,  color: '#ab47bc' }
      ];

      const el = document.createElement('div');
      el.style.cssText = 'height:100%;overflow:auto;padding:14px;background:#0e0e13;color:#f0f0f0;font-family:monospace;font-size:13px;display:flex;flex-direction:column;gap:12px;';
      el.innerHTML = '<div style="font-size:15px;font-weight:700;color:#fff;">Virtual Disk: /dev/vda (WannaCorp NVMe 73 GB)</div>';

      parts.forEach(pt => {
        const pct = Math.min(100, Math.round((pt.used / pt.total) * 100));
        const row = document.createElement('div');
        row.style.cssText = 'background:#171720;border:1px solid #2b2b36;border-radius:6px;padding:10px 12px;';
        row.innerHTML =
          '<div style="display:flex;justify-content:space-between;margin-bottom:6px;">' +
          '  <b>' + pt.mount + '</b>' +
          '  <span style="color:#bbb;">' + pt.used + ' GB / ' + pt.total + ' GB (' + pct + '%)</span>' +
          '</div>' +
          '<div style="height:10px;background:#0a0a0f;border-radius:5px;overflow:hidden;">' +
          '  <div style="width:' + pct + '%;height:100%;background:' + pt.color + ';"></div>' +
          '</div>';
        el.appendChild(row);
      });

      const note = document.createElement('div');
      note.style.cssText = 'font-size:11px;color:#888;margin-top:4px;';
      note.textContent = 'Tracked WannaFiles content: ' + vfsSize.toFixed(1) + ' MB (simulated inside localStorage).';
      el.appendChild(note);

      WannaWM.open({ id: 'diskanalyzer', title: '💽 Disk Analyzer', icon: '💽', width: 520, height: 390, mount: el });
    }
  };

  // ---- App 6: WannaStore (App Store kết nối trực tiếp APT mô phỏng) ----
  const STORE_PKGS = [
    { name: 'neofetch',  ver: '7.1.0-4',  size: '124 kB',  desc: 'System information tool with ASCII logo' },
    { name: 'fastfetch', ver: '2.28.0',   size: '1.4 MB',  desc: 'Fast C-based system info fetcher' },
    { name: 'htop',      ver: '3.3.0-4',  size: '172 kB',  desc: 'Interactive process viewer' },
    { name: 'btop',      ver: '1.3.2-1',  size: '518 kB',  desc: 'Modern resource monitor' },
    { name: 'neovim',    ver: '0.10.2',   size: '2.6 MB',  desc: 'Heavily refactored Vim fork' },
    { name: 'git',       ver: '2.45.2',   size: '4.1 MB',  desc: 'Distributed version control system' },
    { name: 'python3',   ver: '3.12.6',   size: '5.4 MB',  desc: 'Python 3 interpreter' },
    { name: 'rustc',     ver: '1.81.0',   size: '68.4 MB', desc: 'Rust programming language compiler' },
    { name: 'docker',    ver: '27.2.0',   size: '28.6 MB', desc: 'Linux container runtime' },
    { name: 'nmap',      ver: '7.95',     size: '5.8 MB',  desc: 'Network exploration & security scanner' },
    { name: 'ffmpeg',    ver: '7.0.2',    size: '12.4 MB', desc: 'Audio/video transcoding suite' },
    { name: 'cmatrix',   ver: '2.0-6',    size: '42 kB',   desc: 'Matrix digital rain terminal effect' }
  ];

  window.WannaStore = {
    open() {
      pushRecent('wannastore');
      window.__wannaInstalled = window.__wannaInstalled || new Set();

      const el = document.createElement('div');
      el.style.cssText = 'display:flex;flex-direction:column;height:100%;background:#101015;color:#f0f0f0;font-family:"Segoe UI",system-ui,monospace;font-size:13px;';
      el.innerHTML =
        '<div style="padding:8px 12px;background:#191922;border-bottom:1px solid #2e2e3a;display:flex;gap:8px;align-items:center;">' +
        '  <b>WannaStore</b>' +
        '  <input id="ws-q" placeholder="Filter packages..." style="flex:1;background:#0d0d12;color:#fff;border:1px solid #383848;border-radius:4px;padding:4px 8px;outline:none;">' +
        '  <span id="ws-cnt" style="font-size:11px;color:#33ff66;"></span>' +
        '</div>' +
        '<div id="ws-list" style="flex:1;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:8px;"></div>';

      const qEl = el.querySelector('#ws-q');
      const cntEl = el.querySelector('#ws-cnt');
      const listEl = el.querySelector('#ws-list');

      function render() {
        const kw = (qEl.value || '').toLowerCase();
        cntEl.textContent = 'Installed: ' + window.__wannaInstalled.size;
        listEl.innerHTML = '';
        STORE_PKGS.filter(pk => pk.name.includes(kw) || pk.desc.toLowerCase().includes(kw)).forEach(pk => {
          const isInst = window.__wannaInstalled.has(pk.name);
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:8px 10px;background:#181822;border:1px solid #2b2b38;border-radius:6px;';
          row.innerHTML =
            '<div style="flex:1;">' +
            '  <div><b>' + pk.name + '</b> <span style="color:#888;font-size:11px;">v' + pk.ver + ' • ' + pk.size + '</span></div>' +
            '  <div style="font-size:11px;color:#aaa;">' + pk.desc + '</div>' +
            '</div>';
          const btn = document.createElement('button');
          btn.textContent = isInst ? 'Remove' : 'Install';
          btn.style.cssText = 'border:none;border-radius:4px;padding:4px 12px;cursor:pointer;font-size:12px;font-weight:600;color:#fff;background:' + (isInst ? '#b71c1c' : '#2e7d32') + ';';
          btn.onclick = () => {
            if (isInst) window.__wannaInstalled.delete(pk.name);
            else window.__wannaInstalled.add(pk.name);
            render();
          };
          row.appendChild(btn);
          listEl.appendChild(row);
        });
      }
      qEl.oninput = render;
      render();
      WannaWM.open({ id: 'wannastore', title: '🛍️ WannaStore (APT)', icon: '🛍️', width: 600, height: 420, mount: el });
    }
  };

  // ---- App 7: Settings (Display, Theme, Wallpaper, Sound, Network) ----
  const SET_KEY = 'wannaos_settings_v2';
  const DEFAULT_SET = {
    theme: 'Red Glow',
    wallpaper: 'Dark Void',
    sound: true,
    wifi: true,
    resolution: '1920x1200'
  };
  function loadSet() {
    try { return { ...DEFAULT_SET, ...JSON.parse(localStorage.getItem(SET_KEY) || '{}') }; }
    catch (_) { return { ...DEFAULT_SET }; }
  }
  function applyDesktopTheme(s) {
    const desk = document.getElementById('desktop');
    if (!desk) return;
    if (s.wallpaper === 'Red Grid') {
      desk.style.background = 'radial-gradient(circle at center, #220000 0%, #050000 100%)';
    } else if (s.wallpaper === 'Matrix Dark') {
      desk.style.background = 'radial-gradient(circle at center, #001f0c 0%, #020804 100%)';
    } else {
      desk.style.background = '';
    }
  }

  window.WannaSettings = {
    open() {
      pushRecent('settings');
      let cfg = loadSet();

      const el = document.createElement('div');
      el.style.cssText = 'height:100%;overflow:auto;padding:14px;background:#121218;color:#f0f0f0;font-family:"Segoe UI",system-ui,monospace;font-size:13px;display:flex;flex-direction:column;gap:12px;';

      function row(label, control) {
        const d = document.createElement('div');
        d.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#1a1a24;border:1px solid #2c2c38;border-radius:6px;';
        d.innerHTML = '<span>' + label + '</span>';
        d.appendChild(control);
        return d;
      }

      const selTheme = document.createElement('select');
      ['Red Glow', 'Cyber Cyan', 'Matrix Green'].forEach(v => {
        const o = document.createElement('option'); o.value = v; o.textContent = v; if (cfg.theme === v) o.selected = true; selTheme.appendChild(o);
      });
      selTheme.style.cssText = 'background:#0d0d12;color:#fff;border:1px solid #444;padding:3px 8px;';
      selTheme.onchange = () => { cfg.theme = selTheme.value; localStorage.setItem(SET_KEY, JSON.stringify(cfg)); };

      const selWall = document.createElement('select');
      ['Dark Void', 'Red Grid', 'Matrix Dark'].forEach(v => {
        const o = document.createElement('option'); o.value = v; o.textContent = v; if (cfg.wallpaper === v) o.selected = true; selWall.appendChild(o);
      });
      selWall.style.cssText = 'background:#0d0d12;color:#fff;border:1px solid #444;padding:3px 8px;';
      selWall.onchange = () => { cfg.wallpaper = selWall.value; localStorage.setItem(SET_KEY, JSON.stringify(cfg)); applyDesktopTheme(cfg); };

      const mkToggle = (key) => {
        const b = document.createElement('button');
        const upd = () => {
          b.textContent = cfg[key] ? 'ON' : 'OFF';
          b.style.cssText = 'border:none;border-radius:4px;padding:3px 12px;cursor:pointer;color:#fff;font-weight:600;background:' + (cfg[key] ? '#2e7d32' : '#555') + ';';
        };
        upd();
        b.onclick = () => { cfg[key] = !cfg[key]; localStorage.setItem(SET_KEY, JSON.stringify(cfg)); upd(); };
        return b;
      };

      const resLbl = document.createElement('span');
      resLbl.style.color = '#33ff66';
      resLbl.textContent = window.screen.width + 'x' + window.screen.height;

      el.appendChild(row('Accent Theme', selTheme));
      el.appendChild(row('Desktop Wallpaper', selWall));
      el.appendChild(row('Display Resolution', resLbl));
      el.appendChild(row('System Sound', mkToggle('sound')));
      el.appendChild(row('Network (eth0 / Wi-Fi)', mkToggle('wifi')));

      const note = document.createElement('div');
      note.style.cssText = 'font-size:11px;color:#888;';
      note.textContent = 'All settings are saved locally in WannaOS sandbox (localStorage).';
      el.appendChild(note);

      applyDesktopTheme(cfg);
      WannaWM.open({ id: 'settings', title: '⚙️ Settings', icon: '⚙️', width: 480, height: 340, mount: el });
    }
  };

  // ---- App 8: Screenshot (Flash + lưu record vào WannaFiles/Downloads) ----
  window.WannaScreenshot = {
    open() {
      pushRecent('screenshot');
      const flash = document.createElement('div');
      flash.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;opacity:0.85;transition:opacity 0.35s ease;pointer-events:none;';
      document.body.appendChild(flash);
      setTimeout(() => { flash.style.opacity = '0'; setTimeout(() => flash.remove(), 360); }, 60);

      const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const fname = 'wannaos-shot-' + ts + '.png';
      const wins = document.querySelectorAll('.winbox').length;

      // Lưu metadata ảnh chụp vào WannaFiles/Downloads
      try {
        const vfs = loadVfs();
        vfs.Downloads = vfs.Downloads || [];
        vfs.Downloads.unshift({
          name: fname,
          size: 0.6,
          content: '[WannaOS Screenshot]\nTime: ' + new Date().toLocaleString() + '\nResolution: ' + window.screen.width + 'x' + window.screen.height + '\nOpen windows: ' + wins
        });
        saveVfs(vfs);
      } catch (_) {}

      const el = document.createElement('div');
      el.style.cssText = 'height:100%;padding:16px;background:#101016;color:#f0f0f0;font-family:monospace;display:flex;flex-direction:column;gap:10px;justify-content:center;align-items:center;text-align:center;';
      el.innerHTML =
        '<div style="font-size:32px;">📸</div>' +
        '<div style="font-size:15px;font-weight:700;color:#33ff66;">Screenshot Captured!</div>' +
        '<div style="font-size:12px;color:#ccc;">Saved to <b>WannaFiles / Downloads / ' + fname + '</b></div>' +
        '<div style="font-size:11px;color:#888;">Captured ' + wins + ' open window(s) • ' + window.screen.width + 'x' + window.screen.height + '</div>';

      WannaWM.open({ id: 'screenshot', title: '📸 Screenshot', icon: '📸', width: 420, height: 220, mount: el });
    }
  };

  // ---- App 9: WannaPython (Real Python 3 via local Pyodide WASM) ----
  let _pyodidePromise = null;
  function getPyodide() {
    if (!_pyodidePromise) {
      if (typeof loadPyodide !== 'function') return Promise.reject(new Error('pyodide.js not loaded'));
      _pyodidePromise = loadPyodide({ indexURL: 'apps/pyodide/' });
    }
    return _pyodidePromise;
  }

  window.WannaPython = {
    open() {
      pushRecent('wannapython');
      const el = document.createElement('div');
      el.style.cssText = 'display:flex;flex-direction:column;height:100%;background:#0e0e14;color:#f0f0f0;font-family:monospace;';
      el.innerHTML =
        '<div style="display:flex;gap:8px;align-items:center;padding:6px 10px;background:#181822;border-bottom:1px solid #2e2e3a;">' +
        '  <b>🐍 Python 3 (Pyodide WASM)</b>' +
        '  <button id="py-run" style="background:#2e7d32;color:#fff;border:none;padding:3px 12px;border-radius:3px;cursor:pointer;font-weight:700;">Run (Ctrl+Enter)</button>' +
        '  <span id="py-st" style="font-size:11px;color:#ffcc00;">Idle</span>' +
        '</div>' +
        '<textarea id="py-code" spellcheck="false" style="flex:1;background:#0a0a0f;color:#e8e8e8;border:none;outline:none;padding:10px;font-family:monospace;font-size:13px;resize:none;">import sys, math\nprint("Python:", sys.version.split()[0])\nprint("sqrt(144) =", math.sqrt(144))\nfor i in range(1, 6):\n    print("WannaOS step", i)</textarea>' +
        '<pre id="py-out" style="margin:0;height:140px;overflow:auto;background:#050508;color:#33ff66;border-top:1px solid #2e2e3a;padding:10px;font-size:12px;white-space:pre-wrap;">Click Run to boot Pyodide WASM...</pre>';

      const ta = el.querySelector('#py-code');
      const out = el.querySelector('#py-out');
      const st = el.querySelector('#py-st');

      async function runCode() {
        st.textContent = 'Loading WASM...';
        st.style.color = '#ffcc00';
        try {
          const py = await getPyodide();
          st.textContent = 'Running...';
          let buf = '';
          py.setStdout({ batched: (s) => { buf += s + '\n'; } });
          py.setStderr({ batched: (s) => { buf += s + '\n'; } });
          const res = await py.runPythonAsync(ta.value);
          if (res !== undefined && res !== null) buf += String(res) + '\n';
          out.style.color = '#33ff66';
          out.textContent = buf || '(no output)';
          st.textContent = 'Done';
          st.style.color = '#33ff66';
        } catch (err) {
          out.style.color = '#ff5555';
          out.textContent = String(err);
          st.textContent = 'Error';
          st.style.color = '#ff5555';
        }
      }

      el.querySelector('#py-run').onclick = runCode;
      ta.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') { e.preventDefault(); runCode(); }
      });

      WannaWM.open({ id: 'wannapython', title: '🐍 WannaPython 3', icon: '🐍', width: 660, height: 460, mount: el });
    }
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Meta' && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      window.WannaLauncher.toggle();
    } else if (e.key === 'Escape') {
      const l = document.getElementById('wannaos-launcher');
      if (l) l.remove();
    }
  });
})();
