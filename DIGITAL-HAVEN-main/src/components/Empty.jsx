export default function Empty({ title, children, body }) {
  return <section className="empty-state"><div className="empty-mark">✧</div><h2 className="serif">{title}</h2>{body && <p>{body}</p>}{children}</section>;
}
