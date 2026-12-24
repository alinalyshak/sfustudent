import React, { useEffect, useState, useRef } from "react";

export default function Todo({item, update, remove}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.text);
  const field = useRef(null);
  const edit = useRef(null);
  const wasEditing = useRef(false);
  useEffect(() => {
    if (editing) field.current.focus();
    else if (wasEditing.current) edit.current.focus();
    wasEditing.current = editing;
  }, [editing]);

  function save(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    update({text: draft.trim()});
    setEditing(false);
  }
  if (editing) return <li><form onSubmit={save}>
    <label htmlFor={item.id}>New name for {item.text}</label>
    <input id={item.id} type="text" ref={field} value={draft} required onChange={e => setDraft(e.target.value)} />
    <div className="row">
      <button type="button" onClick={() => setEditing(false)}>Cancel</button>
      <button className="primary">Save</button>
    </div>
  </form></li>;
  return <li>
    <label><input type="checkbox" checked={item.done} onChange={e => update({done: e.target.checked})} />{item.text}</label>
    <div className="row">
      <button ref={edit} onClick={() => {setDraft(item.text); setEditing(true);}} aria-label={"Edit " + item.text}>Edit</button>
      <button className="delete" onClick={remove} aria-label={"Delete " + item.text}>Delete</button>
    </div>
  </li>;
}
