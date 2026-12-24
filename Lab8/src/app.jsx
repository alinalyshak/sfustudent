import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Pages from "./components/Pages";
import React, { useEffect, useState } from "react";
import { restore, persist } from "./storage";

function AppComponent() {
  const [products, change] = useState([]);
  const [entries, write] = useState(restore);
  useEffect(() => persist(entries), [entries]);

  function commit(row) {
    change(current => {
      const index = current.findIndex(p => p.id === row.id);
      if (index < 0) return current.concat(row);
      return current.map(p => p.id === row.id ? row : p);
    });
  }
  return <Pages products={products} entries={entries} commit={commit}
    drop={id => change(all => all.filter(p => p.id !== id))}
    publish={post => write(all => [post, ...all])}
    erase={id => write(all => all.filter(post => post.id !== id))} />;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter><AppComponent /></BrowserRouter>
);
