import React from "react";
import { Link } from "react-router-dom";

export default function Feed({entries, erase, links = false}) {
  if (!entries.length) return <p>Публикаций пока нет.</p>;
  return entries.map(post => <article key={post.id}>
    <time dateTime={post.date}>{new Date(post.date).toLocaleString("ru-RU")}</time>
    <h2>{links ? <Link to={"/read/" + post.id}>{post.title}</Link> : post.title}</h2>
    <p>{post.text}</p>
    <button className="remove" onClick={() => erase(post.id)}>Удалить</button>
  </article>);
}
