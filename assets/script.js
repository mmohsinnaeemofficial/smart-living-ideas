// Smart Living Ideas - small enhancements, no tracking by default.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Email form is a placeholder until a provider endpoint is configured.
  // Replace the form action in HTML with your Formspree / ConvertKit / MailerLite endpoint.
  document.querySelectorAll('form[data-placeholder-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      if (form.action.includes('YOUR_FORM_ID') || form.action.includes('example.com')) {
        event.preventDefault();
        const msg = form.querySelector('[data-form-message]');
        if (msg) msg.textContent = 'Email signup is being set up. Please check back soon.';
      }
    });
  });
});
