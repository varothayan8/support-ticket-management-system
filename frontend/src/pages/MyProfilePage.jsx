import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUser, updateUser, deleteUser } from '../api/userApi';
import { getErrorMessage } from '../api/client';
import { Alert, Loader, ConfirmModal } from '../components/Feedback';
import { userId, profileChanges } from '../utils/access';
export default function MyProfilePage() {
  const { user, refreshProfile, logout } = useAuth();
  const id = userId(user), navigate = useNavigate();
  const [form,setForm] = useState({name:'',email:'',password:'',confirm:''});
  const [loaded,setLoaded] = useState(false);
  const [loading,setLoading] = useState(true), [busy,setBusy] = useState(false), [error,setError] = useState(''), [success,setSuccess] = useState(''), [confirm,setConfirm] = useState(false);
  const load = useCallback(async () => {setLoading(true);setLoaded(false);setError('');try {const data=await getUser(id);const u=data.user ?? data;setForm({name:u.name,email:u.email,password:'',confirm:''});setLoaded(true);} catch(e){setError(getErrorMessage(e,'Unable to load profile.'));} finally{setLoading(false);}},[id]);
  useEffect(()=>{load();},[load]);
  async function save(e){e.preventDefault();setError('');setSuccess('');setBusy(true);try{const changes=profileChanges(form);await updateUser(id,changes);refreshProfile({name:changes.name,email:changes.email});setForm(f=>({...f,password:'',confirm:''}));setSuccess('Profile updated successfully.');}catch(e){setError(getErrorMessage(e,'Could not update profile.'));}finally{setBusy(false);}}
  async function remove(){setBusy(true);setError('');try{await deleteUser(id);logout();navigate('/',{replace:true});}catch(e){setError(getErrorMessage(e,'Could not delete account.'));setConfirm(false);}finally{setBusy(false);}}
  return <div className="page page-narrow"><div className="page-header"><div><h2>My Profile</h2><p className="muted">View and manage your account.</p></div></div><Alert onRetry={load}>{error}</Alert><Alert type="info">{success}</Alert>{loading?<Loader />:<section className="card profile-card"><p>Account role: <strong>{user.role}</strong></p><form className="form" onSubmit={save}>{[['name','Full name','text'],['email','Email','email'],['password','New password (optional)','password'],['confirm','Confirm new password','password']].map(([key,label,type])=><div className="field" key={key}><label htmlFor={`profile-${key}`}>{label}</label><input id={`profile-${key}`} type={type} value={form[key] ?? ''} required={key==='name'||key==='email'} autoComplete={type==='password'?'new-password':key} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))}/></div>)}<button className="btn btn-primary" disabled={busy || !loaded}>Save Changes</button></form></section>}<section className="card profile-card"><h3>Delete account</h3><p className="muted">This permanently removes your account. Existing ticket handling depends on the server.</p><button className="btn btn-danger-outline" disabled={busy} onClick={()=>setConfirm(true)}>Delete Account</button></section><ConfirmModal open={confirm} title="Delete your account?" message="This action cannot be undone." onCancel={()=>{if(!busy)setConfirm(false);}} onConfirm={remove} busy={busy}/></div>;
}
