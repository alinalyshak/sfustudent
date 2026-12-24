import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Pages from "./components/Pages";
import React, { useSyncExternalStore } from "react";
import store from "./store";
import { actions } from "./actions/actions";

function AppComponent() {
  const state = useSyncExternalStore(store.subscribe, store.getState);
  return <Pages {...state}
    commit={row => store.dispatch(actions.commit(row))}
    drop={id => store.dispatch(actions.drop(id))}
    publish={post => store.dispatch(actions.publish(post))}
    erase={id => store.dispatch(actions.erase(id))} />;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter><AppComponent /></BrowserRouter>
);
