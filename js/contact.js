// İletişim formu: doğrulama, taslak kaydı (localStorage), geri bildirim
const form = document.getElementById('contactForm');
const fields = ['name', 'email', 'message'];
const DRAFT_KEY = 'iletisimTaslak';
const okEl = document.getElementById('formOk');

const rules = {
  name: v => v.trim().length >= 2 ? '' : 'Lütfen en az 2 karakterlik bir ad gir.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Geçerli bir e-posta adresi gir (ör. ad@site.com).',
  message: v => v.trim().length >= 10 ? '' : 'Mesaj en az 10 karakter olmalı.'
};

function check(id) {
  const input = document.getElementById(id);
  const msg = rules[id](input.value);
  document.getElementById(id + 'Err').textContent = msg;
  input.classList.toggle('invalid', Boolean(msg));
  input.setAttribute('aria-invalid', String(Boolean(msg)));
  return !msg;
}

try {
  const draft = JSON.parse(localStorage.getItem(DRAFT_KEY)) || {};
  fields.forEach(id => { if (draft[id]) document.getElementById(id).value = draft[id]; });
} catch { /* bozuk taslak yok sayılır */ }

form.addEventListener('input', e => {
  const draft = Object.fromEntries(fields.map(id => [id, document.getElementById(id).value]));
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  if (e.target.classList.contains('invalid')) check(e.target.id);
});

form.addEventListener('submit', e => {
  e.preventDefault();
  okEl.textContent = '';
  const valid = fields.map(check).every(Boolean);
  if (!valid) { form.querySelector('.invalid').focus(); return; }
  form.reset();
  localStorage.removeItem(DRAFT_KEY);
  okEl.textContent = 'Mesajın alındı, teşekkürler!';
});
