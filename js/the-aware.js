(() => {
  'use strict';

  // THE AWARE PLAY URL
  // Change this one value when the interactive story is live.
  // Until then, keep it pointed at the story page.
  const THE_AWARE_PLAY_URL = '/stories/the-aware/';

  document.querySelectorAll('[data-aware-play]').forEach((el) => {
    el.setAttribute('href', THE_AWARE_PLAY_URL);
    if (/^https?:/i.test(THE_AWARE_PLAY_URL)) {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    } else {
      el.removeAttribute('target');
      el.removeAttribute('rel');
    }
  });
})();
