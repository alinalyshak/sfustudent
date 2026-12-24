import React from "react";
import { Routes, Route, NavLink, Link, useNavigate, useParams } from "react-router-dom";
import Basket from "./Basket";
import Composer from "./Composer";
import Feed from "./Feed";

function Single({entries, erase}) {
  const {id} = useParams();
  const go = useNavigate();
  const post = entries.find(x => x.id === id);
  return <>
    <Link to="/read">← К списку</Link>
    {post ? <Feed entries={[post]} erase={id => {erase(id); go("/read");}} /> :
      <p>Публикация не найдена.</p>}
  </>;
}

export default function Pages({products, entries, commit, drop, publish, erase}) {
  const go = useNavigate();
  return <main>
    <header><strong>09 / Redux</strong>
      <nav><NavLink to="/">Покупки</NavLink><NavLink to="/wall">Лента</NavLink>
        <NavLink to="/read">Публикации</NavLink></nav>
    </header>
    <Routes>
      <Route path="/" element={<Basket rows={products} commit={commit} drop={drop} />} />
      <Route path="/wall" element={<>
        <h1>Лента</h1>
        <Composer publish={publish} />
        <Feed entries={entries} erase={erase} />
      </>} />
      <Route path="/read" element={<>
        <h1>Публикации</h1>
        <Link to="/read/new">Написать пост</Link>
        <Feed entries={entries} erase={erase} links />
      </>} />
      <Route path="/read/new" element={<>
        <Link to="/read">← К списку</Link>
        <h1>Новый пост</h1>
        <Composer publish={post => {publish(post); go("/read");}} />
      </>} />
      <Route path="/read/:id" element={<Single entries={entries} erase={erase} />} />
      <Route path="*" element={<Link to="/">Вернуться на главную</Link>} />
    </Routes>
  </main>;
}
