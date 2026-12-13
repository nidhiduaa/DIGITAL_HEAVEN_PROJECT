import { useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Field from '../components/Field';
import Modal from '../components/Modal';
import Empty from '../components/Empty';
import { useApp } from '../context/AppContext';

const blank = { title: '', body: '', category: 'Idea' };
export default function Notes() {
  const [notes, setNotes] = useLocalStorage('dh_notes', []);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Newest');
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const { toast } = useApp();
  const shown = useMemo(() => notes.filter(n => (category === 'All' || (n.category || n.cat) === category) && `${n.title} ${n.body}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => sort === 'Newest' ? (b.updatedAt || b.at || 0)-(a.updatedAt || a.at || 0) : (a.updatedAt || a.at || 0)-(b.updatedAt || b.at || 0)), [notes, search, category, sort]);
  const save = event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const item = { title: String(form.get('title')).trim(), body: String(form.get('body')).trim(), category: String(form.get('category')) };
    const nextErrors = {};
    if (item.title.length < 2) nextErrors.title = 'Enter at least two characters.';
    if (item.body.length < 3) nextErrors.body = 'Write at least three characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (editing?.id) setNotes(notes.map(n => n.id === editing.id ? {...n,...item,updatedAt:Date.now()} : n));
    else setNotes([{...item,id:crypto.randomUUID(),updatedAt:Date.now()},...notes]);
    setEditing(null); toast(editing?.id ? 'Note updated.' : 'Note saved.');
  };
  return <div>
    <div className="page-heading"><span className="eyebrow">MARGINALIA</span><h1 className="serif">Thoughts worth keeping.</h1><p>Your quotes, questions and little discoveries stay in this browser.</p></div>
    <div className="catalog-controls"><label className="search-box"><span>⌕</span><input aria-label="Search notes" placeholder="Search your notes…" value={search} onChange={e => setSearch(e.target.value)}/></label>
      <select aria-label="Filter notes" value={category} onChange={e => setCategory(e.target.value)}><option>All</option><option>Quote</option><option>Idea</option><option>To-read</option></select>
      <select aria-label="Sort notes" value={sort} onChange={e => setSort(e.target.value)}><option>Newest</option><option>Oldest</option></select>
      <button className="gold-button" onClick={() => {setErrors({});setEditing(blank);}}>+ New note</button>
    </div>
    {shown.length ? <div className="notes-grid">{shown.map(note => <article className="note-card" key={note.id}><span className="note-category">{note.category || note.cat || 'Idea'}</span><h2 className="serif">{note.title}</h2><p>{note.body}</p><div className="note-actions"><button onClick={() => {setErrors({});setEditing(note);}}>Edit</button><button onClick={() => {setNotes(notes.filter(n => n.id !== note.id));toast('Note deleted.');}}>Delete</button></div></article>)}</div> : <Empty title="A clean page." body="No notes match this view yet. Add a quote, an idea, or a book to revisit."/>}
    {editing && <Modal title={editing.id ? 'Edit note' : 'New note'} onClose={() => setEditing(null)}><form onSubmit={save} noValidate>
      <Field label="Title" name="title" defaultValue={editing.title} error={errors.title}/>
      <Field label="Type" as="select" name="category" defaultValue={editing.category || editing.cat || 'Idea'}><option>Quote</option><option>Idea</option><option>To-read</option></Field>
      <Field label="Note" as="textarea" name="body" rows="5" defaultValue={editing.body} error={errors.body}/>
      <button className="gold-button full-width" type="submit">Save note</button>
    </form></Modal>}
  </div>;
}
