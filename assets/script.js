// Smart Living Ideas - interactive helpers, no tracking by default.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // FAQ accordion: one open at a time.
  document.querySelectorAll('.faq details').forEach(d => {
    d.addEventListener('toggle', () => {
      if (d.open) document.querySelectorAll('.faq details[open]').forEach(o => { if (o !== d) o.open = false; });
    });
  });

  // Readiness checklist progress.
  document.querySelectorAll('[data-checklist]').forEach(card => {
    const boxes = [...card.querySelectorAll('[data-check]')];
    const bar = card.querySelector('[data-progress-bar]');
    const text = card.querySelector('[data-progress-text]');
    const update = () => {
      const done = boxes.filter(b => b.checked).length;
      if (bar) bar.style.width = (boxes.length ? done / boxes.length * 100 : 0) + '%';
      if (text) text.textContent = done === boxes.length
        ? done + ' of ' + boxes.length + ' done. Strong base — now compare contents, total cost, and refund terms before buying.'
        : done + ' of ' + boxes.length + ' done. Start with the first unchecked item.';
    };
    boxes.forEach(b => b.addEventListener('change', update));
    update();
  });

  // Honest fit quiz.
  document.querySelectorAll('[data-quiz]').forEach(card => {
    const btn = card.querySelector('[data-quiz-btn]');
    const result = card.querySelector('[data-quiz-result]');
    if (!btn || !result) return;
    btn.addEventListener('click', () => {
      const n = [...card.querySelectorAll('[data-quiz-item]')].filter(b => b.checked).length;
      result.textContent = n === 0
        ? 'Result: you may not need this right now. Use the free checklist and revisit if the problem appears.'
        : n === 1
        ? 'Result: possible fit. Read the comparison and check the seller page contents, total cost, and refund terms.'
        : 'Result: strong fit for a closer look. Verify contents, total cost, and refund terms on the seller page, then decide calmly.';
    });
  });

  // Homepage problem finder.
  const finder = document.querySelector('[data-finder]');
  if (finder) {
    const result = document.querySelector('[data-finder-result]');
    finder.querySelectorAll('button[data-guide]').forEach(btn => {
      btn.addEventListener('click', () => {
        finder.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (result) result.innerHTML = 'Best starting guide: <a href="' + btn.dataset.guide + '">' + btn.dataset.label + ' →</a>';
      });
    });
  }

  // Sticky CTA appears after scrolling, dismissible, never blocks content.
  const sticky = document.querySelector('[data-sticky]');
  if (sticky) {
    let dismissed = false;
    const close = sticky.querySelector('[data-sticky-close]');
    if (close) close.addEventListener('click', () => { dismissed = true; sticky.hidden = true; });
    const onScroll = () => { if (!dismissed) sticky.hidden = window.scrollY < 650; };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  // Email forms post directly to MailerLite (fields[email]).
});
