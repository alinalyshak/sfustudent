export const actions = {
  commit: row => ({type: "basket/save", payload: row}),
  drop: id => ({type: "basket/remove", payload: id}),
  publish: post => ({type: "posts/add", payload: post}),
  erase: id => ({type: "posts/delete", payload: id})
};
