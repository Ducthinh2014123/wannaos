window.WannaBrowser = (() => {
  const DEFAULT_URL = 'https://duckduckgo.com';

  function open(initialUrl = DEFAULT_URL) {
    const el = document.createElement('div');
    el.style.cssText = 'display:flex;flex-direction:column;height:100%;background:#0a0000;color:#ff4d4d;font-family:monospace;';

    el.innerHTML = `
      <!-- TAB BAR -->
      <div class="br-tabs" style="display:flex;align-items:center;gap:2px;background:#1a0000;padding:4px 4px 0 4px;border-bottom:1px solid #660000;overflow-x:auto;">
        <button class="br-add-tab" title="New Tab" style="background:#330000;color:#ff4d4d;border:1px solid #660000;border-bottom:none;padding:3px 9px;cursor:pointer;font-weight:bold;border-radius:4px 4px 0 0;">+</button>
      </div>

      <!-- TOOLBAR -->
      <div style="display:flex;align-items:center;gap:4px;padding:4px;background:#110000;border-bottom:1px solid #440000;">
        <button class="br-back" title="Back" style="background:#220000;color:#ff4d4d;border:1px solid #660000;padding:2px 6px;cursor:pointer;">◀</button>
        <button class="br-fwd" title="Forward" style="background:#220000;color:#ff4d4d;border:1px solid #660000;padding:2px 6px;cursor:pointer;">▶</button>
        <button class="br-reload" title="Reload" style="background:#220000;color:#ff4d4d;border:1px solid #660000;padding:2px 6px;cursor:pointer;">↻</button>
        <input class="br-url" type="text" placeholder="Enter URL..." style="flex:1;background:#000;color:#ff6666;border:1px solid #660000;padding:3px 8px;outline:none;font-family:monospace;" />
        <button class="br-go" style="background:#660000;color:#fff;border:none;padding:3px 10px;cursor:pointer;font-weight:bold;">Go</button>
      </div>

      <!-- VIEWPORT (chứa tất cả iframe của các tab) -->
      <div class="br-viewport" style="flex:1;position:relative;background:#000;"></div>
    `;

    const tabBar = el.querySelector('.br-tabs');
    const addBtn = el.querySelector('.br-add-tab');
    const urlInput = el.querySelector('.br-url');
    const viewport = el.querySelector('.br-viewport');

    let tabs = [];
    let activeId = null;
    let tabCounter = 0;

    function normalizeUrl(raw) {
      let u = raw.trim();
      if (!u) return DEFAULT_URL;
      if (!/^https?:\/\//i.test(u)) {
        if (u.includes('.') && !u.includes(' ')) u = 'https://' + u;
        else u = 'https://duckduckgo.com/?q=' + encodeURIComponent(u);
      }
      try {
        const parsed = new URL(u);
        const host = parsed.hostname.toLowerCase();
        if (host !== 'music.youtube.com' && (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com' || host === 'youtu.be')) {
          const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
          if (yt) return 'https://2001-470-ffe5-20ff-be24-11ff-fe5f-2ee5.sslip.io/?v=' + yt[1];
          return 'https://2001-470-ffe5-20ff-be24-11ff-fe5f-2ee5.sslip.io' + parsed.pathname + parsed.search + parsed.hash;
        }
      } catch (_) {}
      return u;
    }

    function shortTitle(url) {
      try {
        return new URL(url).hostname.replace(/^www\./, '');
      } catch {
        return 'New Tab';
      }
    }

    function createTab(url = DEFAULT_URL) {
      const id = ++tabCounter;
      const targetUrl = normalizeUrl(url);

      // Tạo nút Tab trên thanh tab bar
      const tabEl = document.createElement('div');
      tabEl.dataset.tabId = id;
      tabEl.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px;background:#220000;color:#cc4444;border:1px solid #550000;border-bottom:none;border-radius:4px 4px 0 0;cursor:pointer;max-width:160px;font-size:12px;user-select:none;';

      const titleEl = document.createElement('span');
      titleEl.textContent = shortTitle(targetUrl);
      titleEl.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';

      const closeEl = document.createElement('span');
      closeEl.textContent = '×';
      closeEl.title = 'Close Tab';
      closeEl.style.cssText = 'font-weight:bold;padding:0 3px;color:#ff4d4d;';
      closeEl.onclick = (e) => {
        e.stopPropagation();
        closeTab(id);
      };

      tabEl.append(titleEl, closeEl);
      tabEl.onclick = () => switchTab(id);
      tabBar.insertBefore(tabEl, addBtn);

      // Tạo iframe riêng cho tab này
      const iframe = document.createElement('iframe');
      iframe.src = targetUrl;
      iframe.style.cssText = 'width:100%;height:100%;border:none;display:none;background:#fff;';
      iframe.setAttribute('allow', 'autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; gyroscope; gamepad; clipboard-read; clipboard-write');
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      viewport.appendChild(iframe);

      tabs.push({ id, url: targetUrl, tabEl, titleEl, iframe });
      switchTab(id);
    }

    function switchTab(id) {
      activeId = id;
      tabs.forEach((t) => {
        const isAct = t.id === id;
        t.iframe.style.display = isAct ? 'block' : 'none';
        t.tabEl.style.background = isAct ? '#550000' : '#220000';
        t.tabEl.style.color = isAct ? '#ffffff' : '#cc4444';
        if (isAct) urlInput.value = t.url;
      });
    }

    function closeTab(id) {
      const idx = tabs.findIndex((t) => t.id === id);
      if (idx === -1) return;

      const [removed] = tabs.splice(idx, 1);
      removed.tabEl.remove();
      removed.iframe.remove();

      if (tabs.length === 0) {
        createTab(DEFAULT_URL);
      } else if (activeId === id) {
        const nextTab = tabs[Math.max(0, idx - 1)];
        switchTab(nextTab.id);
      }
    }

    function navigate(rawUrl) {
      const current = tabs.find((t) => t.id === activeId);
      if (!current) return;
      const targetUrl = normalizeUrl(rawUrl);
      current.url = targetUrl;
      current.iframe.src = targetUrl;
      current.titleEl.textContent = shortTitle(targetUrl);
      urlInput.value = targetUrl;
    }

    // Gắn sự kiện
    addBtn.onclick = () => createTab(DEFAULT_URL);
    el.querySelector('.br-go').onclick = () => navigate(urlInput.value);
    urlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') navigate(urlInput.value);
    });
    el.querySelector('.br-reload').onclick = () => {
      const cur = tabs.find((t) => t.id === activeId);
      if (cur) cur.iframe.src = cur.url;
    };
    el.querySelector('.br-back').onclick = () => {
      try { tabs.find((t) => t.id === activeId)?.iframe.contentWindow.history.back(); } catch {}
    };
    el.querySelector('.br-fwd').onclick = () => {
      try { tabs.find((t) => t.id === activeId)?.iframe.contentWindow.history.forward(); } catch {}
    };

    // Khởi tạo tab đầu tiên
    createTab(initialUrl);

    WannaWM.open({
      id: 'browser',
      title: 'Browser',
      width: 920,
      height: 600,
      mount: el,
    });
  }

  return { open };
})();
