import React, { useState } from "react";

const currency = new Intl.NumberFormat("ru-RU", {style: "currency", currency: "RUB"});
const money = cents => currency.format(cents / 100);
const blank = { name: "", price: "", count: "" };

export default function Basket({rows, commit, drop}) {
  const [form, fill] = useState(blank);
  const [error, warn] = useState("");
  const total = rows.reduce((acc, r) => acc + r.cents * r.count, 0);

  function input(key) {
    return {value: form[key], onChange: e => {
      warn("");
      fill({...form, [key]: e.target.value});
    }};
  }
  function edit(row) {
    fill({id: row.id, name: row.name, price: (row.cents / 100).toFixed(2), count: String(row.count)});
    warn("");
    document.getElementById("product").focus();
  }
  function reset() {
    fill(blank);
    warn("");
  }
  function submit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const price = form.price.trim().replace(",", ".");
    const count = Number(form.count);
    if (!name) return warn("Введите название покупки.");
    if (!/^\d{1,9}(\.\d{1,2})?$/.test(price) || Number(price) <= 0)
      return warn("Укажите положительную цену до 999 999 999,99 ₽ с точностью до копеек.");
    if (!/^\d+$/.test(form.count) || !Number.isSafeInteger(count) || count < 1)
      return warn("Количество должно быть целым числом больше нуля.");
    const cents = Math.round(Number(price) * 100);
    const old = rows.find(row => row.id === form.id);
    const next = total - (old ? old.cents * old.count : 0) + cents * count;
    if (!Number.isSafeInteger(next) || next > 1e15) return warn("Слишком большая сумма.");
    commit({id: form.id ?? crypto.randomUUID(), name, count, cents});
    reset();
  }
  return <>
    <h1>Покупки</h1>
    <form onSubmit={submit}>
      <div className="fields">
        <label>Товар<input id="product" maxLength={100} {...input("name")} /></label>
        <label>Цена, ₽<input inputMode="decimal" {...input("price")} /></label>
        <label>Количество<input inputMode="numeric" {...input("count")} /></label>
      </div>
      {error && <p role="alert">{error}</p>}
      <button>{form.id ? "Сохранить" : "Добавить"}</button>
      {form.id && <button className="light" type="button" onClick={reset}>Отмена</button>}
    </form>
    <div className="scroll">
      <table>
        <thead><tr><th>Товар</th><th>Цена</th><th>Кол-во</th><th>Стоимость</th><th>Действия</th></tr></thead>
        <tbody>
          {!rows.length && <tr><td colSpan="5">Добавьте первую покупку</td></tr>}
          {rows.map(r => <tr key={r.id} onDoubleClick={() => edit(r)}>
            <td>{r.name}</td><td>{money(r.cents)}</td><td>{r.count}</td><td>{money(r.cents * r.count)}</td>
            <td><button className="light" onClick={() => edit(r)}>Изменить</button>
              <button className="remove" onClick={() => {drop(r.id); if (form.id === r.id) reset();}}>Удалить</button></td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <h2>Итого <output>{money(total)}</output></h2>
  </>;
}
