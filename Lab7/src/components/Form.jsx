import React, { useState } from "react";

export default function Form({add}) {
  const [text, setText] = useState("");
  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    add(text.trim());
    setText("");
  }
  return <form onSubmit={submit}>
    <label htmlFor="task">What needs to be done?</label>
    <input id="task" type="text" autoComplete="off" required value={text} onChange={e => setText(e.target.value)} />
    <button className="primary">Add</button>
  </form>;
}
