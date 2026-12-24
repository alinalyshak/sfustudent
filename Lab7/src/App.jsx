import React, { useEffect, useRef, useState } from "react";
import Todo from "./components/Todo";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";

const tests = {
  All: () => true,
  Active: item => !item.done,
  Completed: item => item.done
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [mode, setMode] = useState("All");
  const heading = useRef(null);
  const previousCount = useRef(0);
  useEffect(() => {
    if (previousCount.current > tasks.length) heading.current.focus();
    previousCount.current = tasks.length;
  }, [tasks.length]);

  function add(text) {
    setTasks(items => [...items, { id: crypto.randomUUID(), text, done: false }]);
  }
  function change(id, patch) {
    setTasks(items => items.map(item => item.id === id ? {...item, ...patch} : item));
  }
  const visible = tasks.filter(tests[mode]);
  return <main>
    <h1>TodoMatic</h1>
    <Form add={add} />
    <div className="row">
      {Object.keys(tests).map(key =>
        <FilterButton key={key} label={key} selected={mode === key} choose={setMode} />)}
    </div>
    <h2 ref={heading} tabIndex="-1" id="list-title">{visible.length} {visible.length === 1 ? "task" : "tasks"} remaining</h2>
    <ul role="list" aria-labelledby="list-title">
      {visible.map(item => <Todo key={item.id} item={item}
        update={patch => change(item.id, patch)}
        remove={() => setTasks(items => items.filter(t => t.id !== item.id))} />)}
    </ul>
  </main>;
}
