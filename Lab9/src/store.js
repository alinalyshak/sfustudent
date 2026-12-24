// Redux 5.0.1, модуль createStore из официального исходного кода.
import { createStore } from "../vendor/redux.js";
import reduce from "./reducer";
import { restore, persist } from "./storage";

const store = createStore(reduce, {products: [], entries: restore()});
store.subscribe(() => persist(store.getState().entries));
export default store;
