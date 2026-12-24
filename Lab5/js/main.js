function readNumber(raw) {
  const value = raw.trim().replace(',', '.');
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) || !Number.isFinite(+value))
    throw Error('Проверьте ввод чисел. Пример записи: 12,5.');
  return value;
}

function credit(data) {
  const values = ['amount', 'target'].map(key => readNumber(data.get(key)));
  if (values.some(x => +x <= 0)) throw Error('Обе суммы должны быть положительными.');
  // Сравниваем целые величины, чтобы точно отслеживать равенство порогу.
  const digits = Math.max(...values.map(x => (x.split('.')[1] || '').length));
  const [m, s] = values.map(x => {
    const [int, fraction = ''] = x.split('.');
    return BigInt(int + fraction.padEnd(digits, '0'));
  });
  let n = 0n;
  while (m * 6n ** n <= s * 5n ** n) n++;
  return 'Количество лет до превышения порога: ' + n;
}

function numbers(data) {
  const parts = data.get('series').trim().split(/\s+/);
  const a = [];
  let from = -1;
  for (let i = 0; i < parts.length; i++) {
    a[i] = Number(readNumber(parts[i]));
    if (Math.sin(a[i]) < 0) from = i;
  }
  let sum = 0;
  if (from >= 0) {
    for (let i = from; i < a.length; i++) sum += a[i];
    if (!Number.isFinite(sum)) throw Error('Сумма выходит за диапазон чисел.');
  }
  const answer = from < 0 ? 'Нет чисел с отрицательным синусом.' : 'Сумма = ' + Number(sum.toPrecision(15));
  const kept = parts.filter(raw => {
    const whole = raw.replace(/^[+-]/, '').split(/[.,]/)[0];
    return !/^[2357]+$/.test(String(BigInt(whole || '0')));
  });
  return 'А. ' + answer + '\nБ. ' + (kept.join(' ') || 'Массив пуст.');
}

function directories(data) {
  const path = data.get('file').trim();
  const windows = /^(?:[a-z]:[\\/]|[\\/]{2})/i.test(path);
  const normalized = windows ? path.replaceAll('\\', '/') : path;
  const prefix = normalized.match(/^(?:[a-z]:\/|\/\/[^/]+\/[^/]+\/|\/)/i);
  if (!prefix) throw Error('Укажите полный путь, начиная с диска или корня.');
  const pieces = normalized.slice(prefix[0].length).split('/');
  if (pieces.some(s => !s.trim() || s === '.' || s === '..' ||
    (windows && (/[<>:"|?*]|[. ]$/.test(s) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(s))))) {
    throw Error('Проверьте названия папок и наличие имени файла.');
  }
  pieces.pop();
  return pieces.length ? pieces.join(' → ') : 'Файл находится в корне.';
}

const tasks = { credit, numbers, directories };
for (const form of document.forms) {
  form.onsubmit = event => {
    event.preventDefault();
    const out = form.querySelector('output');
    try {
      out.value = tasks[form.id](new FormData(form));
      out.className = '';
    } catch (problem) {
      out.value = problem.message;
      out.className = 'error';
    }
  };
}
