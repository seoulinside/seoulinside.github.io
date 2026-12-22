import Link from 'next/link';

export default function List({ posts }) {
  return (
    <div className="grid">
      {posts.map(p => {
        const body = (<>
          {p.image ? <img src={p.image} alt="" loading="lazy" /> : <div className="blank">{p.category}</div>}
          <span>{p.category}</span>
          <h2>{p.title}</h2>
          <p>{p.summary}</p>
          <time>{p.date}</time>
        </>);
        return p.link
          ? <a className="item" key={p.slug} href={p.link}>{body}</a>
          : <Link className="item" key={p.slug} href={`/posts/${p.slug}/`}>{body}</Link>;
      })}
    </div>
  );
}
