import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/gc-logo-light.png';
import MyTicketsPage from './MyTicketsPage';
export function SignedInHome() {
  return <div className="page"><section className="card landing-intro"><h2>GodzillaCoder SupportDesk</h2><p>Report IT problems and track your support requests in one place.</p></section><MyTicketsPage /></div>;
}
export default function HomePage() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/home" replace />;
  return <div className="landing"><header className="landing-nav"><Link to="/"><img src={logo} alt="GodzillaCoder logo" /></Link><div className="landing-actions"><Link className="btn btn-secondary" to="/login">Sign In</Link><Link className="btn btn-primary" to="/register">Sign Up</Link></div></header><main className="landing-body"><section className="landing-intro"><h1>GodzillaCoder SupportDesk</h1><p>Report technical problems, track progress and get support from your IT team.</p><div className="landing-actions"><Link className="btn btn-primary" to="/register">Get started</Link><Link className="btn btn-secondary" to="/login">View support tickets</Link></div></section><section className="landing-grid">{[['Create a ticket','Describe your issue and choose a priority.'],['Track progress','Follow your requests from Open to Resolved.'],['Manage requests','View, update or delete your own support tickets.']].map(([title, text]) => <article className="card" key={title}><h2>{title}</h2><p className="muted">{text}</p></article>)}</section><section className="card"><h2>Support tickets</h2><p className="muted">Sign in to view your real support tickets. Private ticket information is not displayed publicly.</p><Link className="btn btn-outline" to="/login">Sign in to view tickets</Link></section></main><footer className="app-footer">COMP229 · Centennial College · GodzillaCoder</footer></div>;
}
