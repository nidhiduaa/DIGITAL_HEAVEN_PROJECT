import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { useApp } from '../context/AppContext';

export default function Login() {
  const [email,setEmail] = useState('');
  const { setSession, toast } = useApp();
  const navigate = useNavigate();
  const submit = event => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    const name = email.split('@')[0];
    setSession({name,email}); toast('Signed in to this demo session.'); navigate('/workspace/account');
  };
  return <section className="auth-card"><span className="eyebrow">WELCOME BACK</span><h1 className="serif">Return to your shelf.</h1><p className="muted">Demo sign-in uses your email only; there is no backend authentication.</p>
    <form onSubmit={submit}><Field label="Email address" type="email" value={email} onChange={e => setEmail(e.target.value)} required/><button className="gold-button full-width">Continue</button></form>
    <p className="auth-foot">New here? <Link to="/workspace/register">Create a profile</Link></p>
  </section>;
}
