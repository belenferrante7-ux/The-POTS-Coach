// The POTS Coach — small progressive enhancements.

// FAQ accordion: one open at a time, the first open by default (set in HTML).
document.querySelectorAll('.faqs').forEach((list) => {
  const buttons = list.querySelectorAll('.faq button');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      buttons.forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).hidden = true;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
      }
    });
  });
});

// Forms (book a call, newsletter). If the form has an `action` URL it is POSTed
// there (e.g. Formspree, Mailchimp, ConvertKit); otherwise we only show the
// success state. Wire up real endpoints before launch.
document.querySelectorAll('form[data-success]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = form.getAttribute('action');
    const button = form.querySelector('[type="submit"]');
    if (action) {
      button.disabled = true;
      try {
        const res = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.statusText);
      } catch (err) {
        button.disabled = false;
        alert('Sorry, something went wrong. Please try again or message Rosie on Instagram.');
        return;
      }
    }
    form.hidden = true;
    const success = document.getElementById(form.dataset.success);
    success.hidden = false;
    success.focus();
  });
});
