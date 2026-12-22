export default function List({ posts }) {
  return (
    <div className="list">
      {posts.map(p => (
        <a className="item" key={p.slug} href={p.link}>
          <h2>{p.title}</h2>
          {p.subtitle && <h3>{p.subtitle}</h3>}
          {p.excerpt && <p>{p.excerpt}</p>}
          <small>{p.category}{p.date && ` · ${p.date}`}</small>
        </a>
      ))}
    </div>
  );
}
