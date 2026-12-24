const form = document.querySelector('form');
const receipt = document.querySelector('section');
const list = receipt.querySelector('dl');
form.noValidate = true;

const rules = {
  person: [s => /^\p{L}+(?:[-'’]\p{L}+)*(?: +\p{L}+(?:[-'’]\p{L}+)*)+$/u.test(s), 'Укажите имя и фамилию буквами через пробел.'],
  mail: [s => /^[a-z0-9_%+-]+(?:\.[a-z0-9_%+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i.test(s), 'Проверьте адрес почты, например name@example.com.'],
  tel: [s => /^(?:\+7|8)[ -]?(?:\(\d{3}\)|\d{3})[ -]?\d{3}[ -]?\d{2}[ -]?\d{2}$/.test(s), 'Введите номер в формате +7 900 123-45-67.'],
  years: [s => /^\d{1,2}$/.test(s) && Number(s) <= 60, 'Введите целое число от 0 до 60.'],
  area: [s => s !== '', 'Выберите специализацию.'],
  story: [s => s.length >= 10 && /\p{L}/u.test(s), 'Добавьте описание длиной от 10 символов.'],
  agree: [(_, el) => el.checked, 'Чтобы отправить заявку, подтвердите согласие.']
};

function check(el) {
  const [test, hint] = rules[el.id];
  const ok = test(el.value.trim(), el) && el.validity.valid;
  el.setAttribute('aria-invalid', String(!ok));
  document.getElementById(el.id + '-hint').hidden = ok;
  return ok;
}

const controls = Object.keys(rules).map(id => document.getElementById(id));
for (const el of controls) {
  const note = document.createElement('span');
  note.className = 'error';
  note.id = el.id + '-hint';
  note.hidden = true;
  note.textContent = rules[el.id][1];
  el.setAttribute('aria-describedby', note.id);
  (el.closest('.check') || el).after(note);
  el.addEventListener('input', () => {
    receipt.hidden = true;
    if (el.hasAttribute('aria-invalid')) check(el);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  receipt.hidden = true;
  const invalid = controls.filter(el => !check(el));
  if (invalid.length) return invalid[0].focus();
  list.replaceChildren();
  for (const el of controls) {
    const term = document.createElement('dt');
    const answer = document.createElement('dd');
    term.textContent = el.labels[0].textContent;
    answer.textContent = el.checked ? 'Да' : el.value.trim();
    list.append(term, answer);
    el.removeAttribute('aria-invalid');
  }
  form.reset();
  receipt.hidden = false;
  receipt.focus();
});
