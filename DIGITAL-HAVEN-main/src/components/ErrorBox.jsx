export default function ErrorBox({ message, onRetry }) {
  return <section className="error-panel" role="alert"><h2 className="serif">The catalogue is taking a moment.</h2><p>{message}</p><button className="gold-button" onClick={onRetry}>Try again</button></section>;
}
