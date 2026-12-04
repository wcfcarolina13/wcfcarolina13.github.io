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
  const previewToggle = $('fast-preview-toggle');
  const previewDrawer = $('fast-preview-drawer');
  const previewTextEl = $('fast-preview-text');

  const selectedPains = new Set();
  let hasInteracted = false;

  function clamp(text, maxLen) {
    if (!text || text.length <= maxLen) return text || '';
    return text.slice(0, Math.max(0, maxLen - 1)).trimEnd() + '…';
  }

  function buildBookingHref() {
    const hours = Number(hoursInput ? hoursInput.value : 8) || 8;
    const rate = Number(rateInput ? rateInput.value : 45) || 45;
    const annualHours = hours * 52;
    const annualCost = hours * rate * 52;
    const pains = Array.from(selectedPains);

    const focusLine = pains.length
      ? pains.join(', ')
      : 'Cutting down weekly office busywork and quoting/follow-up delays';

    const motivation = clamp(
      focusLine + ' (~' + hours + ' hrs/wk estimated)',
      950
    );

    const notesLines = [
      'Cut-to-the-Chase Setup Brief',
      'Biggest Time/Money Drains: ' + (pains.length ? pains.join(', ') : 'Not selected yet — discuss on call'),
      'Owner Estimate: ' + hours + ' hrs/wk @ $' + rate + '/hr = ~' + annualHours.toLocaleString('en-US') + ' hrs/yr (~$' + annualCost.toLocaleString('en-US') + '/yr, owner estimate)',
      'Requirement: Built in own accounts with human sign-off before anything sends'
    ];
    const notes = clamp(notesLines.join('\n'), 960);

    const params = new URLSearchParams();
    params.set('motivation', motivation);
    params.set('notes', notes);

    return {
      motivation,
      notes,
      href: CAL_BASE + '?' + params.toString(),
      preview: 'What motivated you to book?: ' + motivation + '\n\nAdditional Notes:\n' + notes
    };
  }

  function render() {
    const hours = Number(hoursInput ? hoursInput.value : 8) || 8;
    const rate = Number(rateInput ? rateInput.value : 45) || 45;
    const annualHours = hours * 52;
    const annualCost = hours * rate * 52;

    if (hoursValEl) hoursValEl.textContent = hours + ' hrs/wk';
    if (rateValEl) rateValEl.textContent = '$' + rate + ' / hr';
    if (annualDollarsEl) annualDollarsEl.textContent = '~$' + annualCost.toLocaleString('en-US') + ' / year';
    if (annualHoursEl) annualHoursEl.textContent = '~' + annualHours.toLocaleString('en-US') + ' hours / year tied up in busywork';

    const data = buildBookingHref();
    if (previewTextEl) previewTextEl.textContent = data.preview;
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

  if (previewToggle && previewDrawer) {
    previewToggle.addEventListener('click', () => {
      const open = previewDrawer.classList.toggle('open');
      previewToggle.textContent = open
        ? 'Hide Cal.com notes'
        : 'Preview Cal.com notes';
    });
  }

  render();
})();
