(() => {
  for (const year of document.querySelectorAll('[data-copyright-year]')) {
    year.textContent = String(new Date().getFullYear());
  }
  const cookie = document.getElementById('rec1067964486');
  if (cookie) document.body.append(cookie);
  const hook = '#popup:myform';
  const form = document.querySelector('[data-booking-form]');
  if (!form) return;
  form.querySelector('button[type="submit"]').disabled = false;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const body = [
      ['Name', fields.get('Name')],
      ['Telefon', fields.get('Phone')],
      ['E-Mail', fields.get('Email')],
      ['Nachricht', fields.get('Textarea')],
    ].filter(([, value]) => value?.trim())
      .map(([label, value]) => label + ': ' + value.trim()).join('\r\n');
    const subject = encodeURIComponent('WARSTATION Berlin – Buchungsanfrage');
    window.location.href = 'mailto:berlin@warstation.example?subject=' + subject + '&body=' + encodeURIComponent(body);
  });

  window.addEventListener('load', () => {
    if (location.hash === hook) document.querySelector('a[href="' + hook + '"]')?.click();
  });
})();
