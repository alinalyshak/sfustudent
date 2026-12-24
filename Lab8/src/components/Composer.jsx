import React, { useState } from "react";

export default function Composer({publish}) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  function submit(e) {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return setError(true);
    publish({id: crypto.randomUUID(), title: title.trim(), text: text.trim(), date: new Date().toISOString()});
    setTitle("");
    setText("");
    setError(false);
  }
  return <form onSubmit={submit}>
    <label>Заголовок<input maxLength={160} value={title} onChange={e => setTitle(e.target.value)} /></label>
    <label>Текст<textarea rows={4} value={text} onChange={e => setText(e.target.value)} /></label>
    {error && <p role="alert">Заполните заголовок и текст.</p>}
    <button>Опубликовать</button>
  </form>;
}
