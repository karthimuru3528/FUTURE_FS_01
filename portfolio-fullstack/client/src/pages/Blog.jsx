import { Link, useParams } from "react-router-dom";
import { posts } from "../data.js";
import { useSEO } from "../hooks.js";

export function Blog() {
  useSEO("Blog", "Articles about web development and my learning journey.");
  return (
    <section><h2>Blog</h2>
      <div className="grid">{posts.map(p => (
        <article className="card" key={p.slug}>
          <h3><Link to={`/blog/${p.slug}`}>{p.title}</Link></h3>
          <p className="muted">{p.date}</p>
        </article>))}
      </div>
    </section>
  );
}

export function Post() {
  const post = posts.find(p => p.slug === useParams().slug);
  useSEO(post ? post.title : "Not found", post?.body[0]);
  if (!post) return <p>Post not found. <Link to="/blog">Back to blog</Link></p>;
  return (
    <article style={{ padding: "48px 0" }}>
      <Link to="/blog">← All posts</Link>
      <h1>{post.title}</h1><p className="muted">{post.date}</p>
      {post.body.map((t, i) => <p key={i}>{t}</p>)}
    </article>
  );
}
