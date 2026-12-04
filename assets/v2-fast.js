(function () {
  const CAL_BASE = 'https://cal.com/bradley-stone-8zvc5z/30min';

  function $(id) {
    return document.getElementById(id);
  }

  const painButtons = Array.from(document.querySelectorAll('.pain-btn'));
  const hoursInput = $('math-hours');
  const rateInput = $('math-rate');
  const hoursValEl = $('math-hours-val');
  const rateValEl = $('math-rate-val');
  const annualDollarsEl = $('math-annual-dollars');
  const annualHoursEl = $('math-annual-hours');
  const pickerCal = $('fast-picker-cal');
  const heroCal = $('fast-hero-cal');
  const footerCal = $('fast-footer-cal');

  const selectedPains = new Set();
  let hasInteracted = false;

  function clamp(text, maxLen) {
    if (!text || text.length <= maxLen) return text || '';
    return text.slice(0, Math.max(0, maxLen - 1)).trimEnd() + '…';
  }

  function buildBookingHref() {
    const hours = Number(hoursInput ? hoursInput.value : 8) || 8;
    const rate = Number(rateInput ? rateInput.value : 45) || 45;
    const hoursPlus = hours >= 30 ? '+' : '';
    const ratePlus = rate >= 150 ? '+' : '';
    const costPlus = (hours >= 30 || rate >= 150) ? '+' : '';
    const annualHours = hours * 52;
    const annualCost = hours * rate * 52;
    const pains = Array.from(selectedPains);

    const focusLine = pains.length
      ? pains.join(', ')
      : 'Cutting down weekly office busywork and quoting/follow-up delays';

    const motivation = clamp(
      focusLine + ' (~' + hours + hoursPlus + ' hrs/wk estimated)',
      950
    );

    const notesLines = [
      'Cut-to-the-Chase Setup Brief',
      'Biggest Time/Money Drains: ' + (pains.length ? pains.join(', ') : 'Not selected yet — discuss on call'),
      'Owner Estimate: ' + hours + hoursPlus + ' hrs/wk @ $' + rate + ratePlus + '/hr = ~' + annualHours.toLocaleString('en-US') + hoursPlus + ' hrs/yr (~$' + annualCost.toLocaleString('en-US') + costPlus + '/yr, owner estimate)',
      'Requirement: Built in own accounts with human sign-off before anything sends'
    ];
    const notes = clamp(notesLines.join('\n'), 960);

    const params = new URLSearchParams();
    params.set('motivation', motivation);
    params.set('notes', notes);

    return {
      motivation,
      notes,
      href: CAL_BASE + '?' + params.toString()
    };
  }

  function render() {
    const hours = Number(hoursInput ? hoursInput.value : 8) || 8;
    const rate = Number(rateInput ? rateInput.value : 45) || 45;
    const hoursPlus = hours >= 30 ? '+' : '';
    const ratePlus = rate >= 150 ? '+' : '';
    const costPlus = (hours >= 30 || rate >= 150) ? '+' : '';
    const annualHours = hours * 52;
    const annualCost = hours * rate * 52;

    if (hoursValEl) hoursValEl.textContent = hours + hoursPlus + ' hrs/wk';
    if (rateValEl) rateValEl.textContent = '$' + rate + ratePlus + ' / hr';
    if (annualDollarsEl) annualDollarsEl.textContent = '~$' + annualCost.toLocaleString('en-US') + costPlus + ' / year';
    if (annualHoursEl) annualHoursEl.textContent = '~' + annualHours.toLocaleString('en-US') + hoursPlus + ' hours / year tied up in busywork';

    const data = buildBookingHref();
    if (pickerCal) pickerCal.href = data.href;
    if (footerCal) footerCal.href = data.href;
    if (heroCal) heroCal.href = hasInteracted ? data.href : CAL_BASE;
  }

  painButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      hasInteracted = true;
      const pain = btn.dataset.pain || btn.textContent.trim();
      if (selectedPains.has(pain)) {
        selectedPains.delete(pain);
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        selectedPains.add(pain);
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      }
      render();
    });
  });

  if (hoursInput) {
    hoursInput.addEventListener('input', () => {
      hasInteracted = true;
      render();
    });
  }

  if (rateInput) {
    rateInput.addEventListener('input', () => {
      hasInteracted = true;
      render();
    });
  }

  render();

  // Testimonial carousel
  const carousel = document.getElementById('proof-carousel');
  const prevBtn = document.getElementById('proof-prev');
  const nextBtn = document.getElementById('proof-next');
  const countEl = document.getElementById('proof-count');

  if (carousel && prevBtn && nextBtn && countEl) {
    const cards = Array.from(carousel.querySelectorAll('.card'));
    const total = cards.length;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lockUntil = 0;
    let currentStart = 0;

    function getPerView() {
      return window.innerWidth <= 900 ? 1 : 3;
    }

    function getStride() {
      if (cards.length >= 2) {
        const diff = cards[1].offsetLeft - cards[0].offsetLeft;
        if (diff > 0) return diff;
      }
      return cards[0] ? cards[0].offsetWidth : carousel.clientWidth;
    }

    function getStartIndex() {
      const perView = getPerView();
      const maxStart = Math.max(0, total - perView);
      const stride = getStride();
      if (!stride) return 0;
      const idx = Math.round(carousel.scrollLeft / stride);
      return Math.max(0, Math.min(maxStart, idx));
    }

    function updateCount(forcedStart) {
      const perView = getPerView();
      const maxStart = Math.max(0, total - perView);
      const startIdx = typeof forcedStart === 'number'
        ? Math.max(0, Math.min(maxStart, forcedStart))
        : getStartIndex();
      const firstNum = startIdx + 1;
      const lastNum = Math.min(total, startIdx + perView);
      countEl.textContent = perView === 1
        ? `${firstNum} of ${total}`
        : `${firstNum}–${lastNum} of ${total}`;
    }

    function scrollToIndex(targetIdx) {
      const perView = getPerView();
      const maxStart = Math.max(0, total - perView);
      const clamped = Math.max(0, Math.min(maxStart, targetIdx));
      const targetCard = cards[clamped];
      const left = targetCard ? targetCard.offsetLeft : 0;
      currentStart = clamped;
      lockUntil = reducedMotion ? 0 : Date.now() + 650;
      carousel.scrollTo({
        left,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
      updateCount(clamped);
    }

    prevBtn.addEventListener('click', () => {
      const perView = getPerView();
      const maxStart = Math.max(0, total - perView);
      const current = Date.now() < lockUntil ? currentStart : getStartIndex();
      const next = current <= 0 ? maxStart : Math.max(0, current - perView);
      scrollToIndex(next);
    });

    nextBtn.addEventListener('click', () => {
      const perView = getPerView();
      const maxStart = Math.max(0, total - perView);
      const current = Date.now() < lockUntil ? currentStart : getStartIndex();
      const next = current >= maxStart ? 0 : Math.min(maxStart, current + perView);
      scrollToIndex(next);
    });

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextBtn.click();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevBtn.click();
      }
    });

    carousel.addEventListener('scroll', () => {
      if (Date.now() < lockUntil) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateCount());
    }, { passive: true });

    window.addEventListener('resize', () => updateCount(), { passive: true });
    updateCount(0);
  }
})();
