// core.js
(function (W) {
  'use strict';

  // 중복 로드 방지
  if (W.__TM_CORE_LOADED__) return;
  W.__TM_CORE_LOADED__ = true;

  const CORE_VERSION = 'v1.0.0';

  // 공용 LocalStorage 키
  const LS = {
    ENABLED: 'tm_enabled',     // ON / OFF
    TARGET_PID: 'tm_target_pid'
  };

  function log(...args) {
    console.log('[TM-CORE]', ...args);
  }

  function isEnabled() {
    return localStorage.getItem(LS.ENABLED) === '1';
  }

  function start() {
    if (!isEnabled()) {
      log('core is disabled');
      return;
    }

    log('core start', CORE_VERSION);

    // 🔥 여기에 나중에 Ticketlink / OCR / 자동화 로직이 들어간다
  }

  function stop() {
    log('core stop');
  }

  // 외부(UI)에서 호출할 수 있게 노출
  W.TM_CORE = {
    version: CORE_VERSION,
    start,
    stop,
    LS
  };

  log('core loaded', CORE_VERSION);

})(window);
