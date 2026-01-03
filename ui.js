// ui.js
(function (W) {
  'use strict';

  if (W.__TM_UI_LOADED__) return;
  W.__TM_UI_LOADED__ = true;

  function log(...args) {
    console.log('[TM-UI]', ...args);
  }

  function createPanel() {
    const panel = document.createElement('div');
    panel.style.cssText = `
      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 999999;
      background: #111;
      color: #fff;
      padding: 10px;
      border-radius: 8px;
      font-size: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,.4);
    `;

    const btn = document.createElement('button');
    btn.textContent = 'ON / OFF';
    btn.style.cssText = `
      padding: 6px 10px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
    `;

    btn.onclick = () => {
      const cur = localStorage.getItem('tm_enabled') === '1';
      localStorage.setItem('tm_enabled', cur ? '0' : '1');
      log('enabled =', !cur);
      if (W.TM_CORE) W.TM_CORE.start();
    };

    panel.appendChild(btn);
    document.body.appendChild(panel);
  }

  function init() {
    if (!document.body) {
      setTimeout(init, 50);
      return;
    }
    createPanel();
    log('ui loaded');
  }

  init();

})(window);
