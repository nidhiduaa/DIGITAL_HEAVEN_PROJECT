import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { useApp } from '../context/AppContext';

const validate = values => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email.';
  if (values.password.length < 8 || !/\d/.test(values.password)) errors.password = 'Use 8+ characters and at least one number.';
  if (values.confirm !== values.password) errors.confirm = 'Passwords do not match.';
  if (!values.terms) errors.terms = 'Please accept the terms.';
  return errors;
};
export function RegisterForm({ onSuccess = () => {} }) {
  const [values,setValues] = useState({name:'',email:'',password:'',confirm:'',terms:false});
  const [touched,setTouched] = useState({});
  const errors = useMemo(() => validate(values), [values]);
  const update = key => event => setValues(current => ({...current,[key]:key==='terms'?event.target.checked:event.target.value}));
  const blur = key => () => setTouched(current => ({...current,[key]:true}));
  const submit = event => {
    event.preventDefault(); setTouched({name:true,email:true,password:true,confirm:true,terms:true});
    if (Object.keys(errors).length) return;
    onSuccess({name:values.name.trim(),email:values.email.trim()});
  };
  return <form onSubmit={submit} noValidate>
    <Field label="Full name" value={values.name} onChange={update('name')} onBlur={blur('name')} error={touched.name && errors.name}/>
    <Field label="Email address" type="email" value={values.email} onChange={update('email')} onBlur={blur('email')} error={touched.email && errors.email}/>
    <Field label="Password" type="password" value={values.password} onChange={update('password')} onBlur={blur('password')} error={touched.password && errors.password}/>
    <Field label="Confirm password" type="password" value={values.confirm} onChange={update('confirm')} onBlur={blur('confirm')} error={touched.confirm && errors.confirm}/>
    <label className="terms-row"><input type="checkbox" checked={values.terms} onChange={update('terms')} onBlur={blur('terms')}/> I agree to the demo terms</label>
    {touched.terms && errors.terms && <p className="field-error" role="alert">{errors.terms}</p>}
    <button className="gold-button full-width" type="submit">Create reader profile</button>
  </form>;
}
export default function Register() {
  const { setSession, toast } = useApp();
  const navigate = useNavigate();
  return <section className="auth-card"><span className="eyebrow">A PLACE OF YOUR OWN</span><h1 className="serif">Join the reading room.</h1><p className="muted">This is a front-end demonstration. No password is stored or sent to a server.</p>
    <RegisterForm onSuccess={profile => {setSession(profile);toast('Your demo profile is ready.');navigate('/workspace/account');}}/>
    <p className="auth-foot">Already have a profile? <Link to="/workspace/login">Sign in</Link></p>
  </section>;
}
