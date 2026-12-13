export default function Skeletons({ count = 6 }) {
  return <div className="skeleton-grid" aria-label="Loading results" aria-busy="true">{Array.from({length:count},(_,index) => <div className="skeleton-card" key={index}><div className="skeleton-cover"/><div className="skeleton-line"/></div>)}</div>;
}
