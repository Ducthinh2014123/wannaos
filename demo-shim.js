// demo-shim.js - tự động kích hoạt khi chạy trên Cloudflare Pages
window.IS_DEMO = typeof chrome === "undefined" || !chrome.runtime?.id;

if (window.IS_DEMO) {
  window.chrome = window.chrome || {};
  window.chrome.storage = {
    local: {
      get: (keys, cb) => {
        const res = {};
        const list = Array.isArray(keys) ? keys : (typeof keys === "string" ? [keys] : Object.keys(keys || {}));
        list.forEach((k) => {
          const val = localStorage.getItem(`wannaos_${k}`);
          if (val !== null) res[k] = JSON.parse(val);
        });
        cb?.(res);
        return Promise.resolve(res);
      },
      set: (obj, cb) => {
        Object.entries(obj).forEach(([k, v]) => {
          localStorage.setItem(`wannaos_${k}`, JSON.stringify(v));
        });
        cb?.();
        return Promise.resolve();
      },
    },
  };
}
