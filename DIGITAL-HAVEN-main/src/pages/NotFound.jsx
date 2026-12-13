import { Link } from 'react-router-dom';
import Empty from '../components/Empty';
export default function NotFound() {
  return <Empty title="404 — lost between the pages." body="That address doesn't lead to a shelf we know."><Link className="gold-button" to="/workspace">Return home</Link></Empty>;
}
