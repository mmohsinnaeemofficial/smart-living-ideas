// Smart Living Ideas - small enhancements, no tracking by default.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
  // Email forms post directly to MailerLite (fields[email]).
});
