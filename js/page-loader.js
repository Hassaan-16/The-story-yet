/**
 * Full Page Loader Controller
 * Manages full-screen loading animations and progress tracking
 * for Overview (Yellow screen) and Gallery (Black screen).
 */
(function () {
  'use strict';

  function initPageLoader(config = {}) {
    // Auto-detect based on screen elements present in document
    const overviewEl = document.getElementById('overviewLoadingScreen');
    const galleryEl = document.getElementById('galleryLoadingScreen');

    let screen = null;
    let bar = null;
    let percentEl = null;
    let targetReadyEvent = null;
    let minDuration = config.minDuration || 650;
    let maxWaitTime = config.maxWaitTime || 2800;

    if (config.screenId) {
      screen = document.getElementById(config.screenId);
      bar = config.barId ? document.getElementById(config.barId) : null;
      percentEl = config.percentId ? document.getElementById(config.percentId) : null;
      targetReadyEvent = config.targetReadyEvent || null;
    } else if (overviewEl) {
      screen = overviewEl;
      bar = document.getElementById('overviewLoaderBar');
      percentEl = document.getElementById('overviewLoaderPercent');
      targetReadyEvent = 'ipod:ready';
    } else if (galleryEl) {
      screen = galleryEl;
      bar = document.getElementById('galleryLoaderBar');
      percentEl = document.getElementById('galleryLoaderPercent');
      targetReadyEvent = 'camera:ready';
    }

    if (!screen || !bar) return;

    const startTime = Date.now();
    let currentProgress = 0;
    let isDone = false;
    let isReadySignalReceived = false;

    function updateUI(val) {
      currentProgress = Math.min(100, Math.max(currentProgress, Math.round(val)));
      bar.style.width = currentProgress + '%';
      screen.setAttribute('aria-valuenow', currentProgress);
      if (percentEl) {
        percentEl.textContent = currentProgress + '%';
      }
    }

    // Immediate initial step
    updateUI(12);

    // Smooth progress simulation
    const interval = setInterval(() => {
      if (isDone) return;

      if (!isReadySignalReceived) {
        // Progressively advance up to 88% while waiting for assets
        if (currentProgress < 35) {
          updateUI(currentProgress + Math.random() * 8 + 4);
        } else if (currentProgress < 70) {
          updateUI(currentProgress + Math.random() * 4 + 2);
        } else if (currentProgress < 88) {
          updateUI(currentProgress + Math.random() * 2 + 0.8);
        }
      } else {
        // Accelerate to 100%
        updateUI(currentProgress + 10);
        if (currentProgress >= 100) {
          finish();
        }
      }
    }, 40);

    function finish() {
      if (isDone) return;
      isDone = true;
      clearInterval(interval);
      updateUI(100);

      // Brief hold at 100% so user perceives completion
      setTimeout(() => {
        screen.classList.add('is-fade-out');
        setTimeout(() => {
          screen.style.display = 'none';
          screen.setAttribute('aria-hidden', 'true');
        }, 450);
      }, 160);
    }

    function markReady() {
      if (isReadySignalReceived) return;
      isReadySignalReceived = true;
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, minDuration - elapsed);

      setTimeout(() => {
        updateUI(100);
        finish();
      }, remainingTime);
    }

    // Listen to window load event
    if (document.readyState === 'complete') {
      markReady();
    } else {
      window.addEventListener('load', markReady, { once: true });
    }

    // Listen to custom ready event (e.g. 3D models initialized)
    if (targetReadyEvent) {
      window.addEventListener(targetReadyEvent, markReady, { once: true });
    }

    // Listen to granular loader progress if dispatched
    window.addEventListener('page:loadprogress', (e) => {
      if (e.detail && typeof e.detail.percent === 'number') {
        updateUI(e.detail.percent * 0.9);
      }
    });

    // Safety timeout in case of network issues or stalled assets
    setTimeout(() => {
      if (!isDone) {
        markReady();
      }
    }, maxWaitTime);
  }

  // Expose globally
  window.initPageLoader = initPageLoader;

  // Auto-run when DOM is interactive or loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initPageLoader());
  } else {
    initPageLoader();
  }
})();
