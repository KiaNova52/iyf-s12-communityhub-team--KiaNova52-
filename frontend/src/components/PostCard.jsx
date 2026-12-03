function PostCard({ title, excerpt, author, date }) {
  return (
    <article className="post-card">
      <h2>{title}</h2>
      <p>{excerpt}</p>
      <p>By {author}</p>
      <span>{date}</span>
    </article>
  );
}

export default PostCard;