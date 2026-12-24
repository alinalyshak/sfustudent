export default function reduce(state = {products: [], entries: []}, {type, payload}) {
  switch (type) {
    case "basket/save": {
      const exists = state.products.some(item => item.id === payload.id);
      const products = exists
        ? state.products.map(row => row.id === payload.id ? payload : row)
        : [...state.products, payload];
      return {...state, products};
    }
    case "basket/remove":
      return {...state, products: state.products.filter(row => row.id !== payload)};
    case "posts/add":
      return {...state, entries: [payload, ...state.entries]};
    case "posts/delete":
      return {...state, entries: state.entries.filter(post => post.id !== payload)};
    default:
      return state;
  }
}
