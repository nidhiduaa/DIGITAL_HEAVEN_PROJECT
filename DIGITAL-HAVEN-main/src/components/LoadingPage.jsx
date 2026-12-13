export default function LoadingPage() {
  return <main className="page-wrap"><div className="eyebrow">Digital Heaven</div><h1 className="serif">Opening the reading room…</h1><div className="skeleton-grid">{[1,2,3,4].map(x => <div className="skeleton-card" key={x}><div className="skeleton-cover" /><div className="skeleton-line" /></div>)}</div></main>;
}
