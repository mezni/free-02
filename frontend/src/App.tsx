import { useEffect, useState } from 'react'
import { Activity, Bot, ChevronRight, CircleHelp, Command, LayoutDashboard, LogOut, Menu, Search, ShieldCheck, Users } from 'lucide-react'
import { getSummary, login, type User } from './api'

type Page = 'Dashboard' | 'Agent Catalog' | 'Executions'
const agents = [
  {name:'Code Review Agent', type:'Engineering', status:'Published', description:'Reviews pull requests against team standards.', version:'v1.2.0'},
  {name:'Requirements Analyst', type:'Product', status:'Draft', description:'Structures requirements and acceptance criteria.', version:'v0.3.0'},
  {name:'Architecture Advisor', type:'Architecture', status:'Published', description:'Assesses solution options and architecture risks.', version:'v1.0.0'},
  {name:'Test Design Assistant', type:'Quality', status:'Published', description:'Proposes test scenarios from requirements.', version:'v1.1.0'}
]
const executions = [
  {id:'EX-1042', agent:'Code Review Agent', status:'Succeeded', owner:'Platform Team', time:'Today, 10:42'},
  {id:'EX-1041', agent:'Architecture Advisor', status:'Succeeded', owner:'Platform Team', time:'Today, 09:18'},
  {id:'EX-1040', agent:'Requirements Analyst', status:'Running', owner:'Platform Team', time:'Yesterday, 16:51'}
]

function Login({onLogin}:{onLogin:(token:string,user:User)=>void}) {
  const [email,setEmail]=useState('admin@example.local'), [password,setPassword]=useState('ChangeMe-Local-Only-123!'), [error,setError]=useState(''), [busy,setBusy]=useState(false)
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError('');try{const result=await login(email,password);onLogin(result.access_token,result.user)}catch(err){setError(err instanceof Error?err.message:'Sign in failed')}finally{setBusy(false)}}
  return <div className="login-wrap"><form className="login-card" onSubmit={submit}>
    <div className="brand-mark"><Command size={22}/></div><p className="eyebrow">ENTERPRISE AI GOVERNANCE</p><h1>Agent Platform</h1><p className="muted">Sign in to your workspace</p>
    <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
    <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
    {error&&<div className="error">{error}</div>}<button className="primary full" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>
    <p className="login-note">Local development account is prefilled. Change its password before shared use.</p>
  </form></div>
}

export default function App(){
  const [token,setToken]=useState(''),[user,setUser]=useState<User|null>(null),[page,setPage]=useState<Page>('Dashboard'),[summary,setSummary]=useState<any>(null),[sidebarOpen,setSidebarOpen]=useState(true)
  useEffect(()=>{if(token)getSummary(token).then(setSummary).catch(()=>setSummary(null))},[token])
  if(!token||!user)return <Login onLogin={(t,u)=>{setToken(t);setUser(u)}}/>
  const nav=[{name:'Dashboard' as Page,icon:LayoutDashboard},{name:'Agent Catalog' as Page,icon:Bot},{name:'Executions' as Page,icon:Activity}]
  return <div className="shell">
    <aside className={sidebarOpen?'sidebar':'sidebar collapsed'}>
      <div className="brand"><div className="brand-mark small"><Command size={18}/></div>{sidebarOpen&&<div><b>Agent Platform</b><small>ENTERPRISE WORKSPACE</small></div>}</div>
      <div className="nav-label">{sidebarOpen?'WORKSPACE':''}</div>
      {nav.map(item=><button key={item.name} className={`nav-item ${page===item.name?'active':''}`} onClick={()=>setPage(item.name)}><item.icon size={18}/>{sidebarOpen&&item.name}</button>)}
      <div className="sidebar-bottom"><div className="nav-item"><ShieldCheck size={18}/>{sidebarOpen&&'Governance'}</div><div className="nav-item"><Users size={18}/>{sidebarOpen&&'Teams'}</div></div>
      <div className="profile"><div className="avatar">{user.full_name.slice(0,1)}</div>{sidebarOpen&&<div className="profile-text"><b>{user.full_name}</b><small>Platform Admin</small></div>}</div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="icon-btn" onClick={()=>setSidebarOpen(!sidebarOpen)}><Menu size={19}/></button><div className="crumb">Workspace <ChevronRight size={14}/><b>{page}</b></div><div className="top-actions"><div className="env-pill"><span/> LOCAL</div><button className="icon-btn"><Search size={18}/></button><button className="icon-btn"><CircleHelp size={18}/></button><button className="icon-btn" title="Sign out" onClick={()=>{setToken('');setUser(null);setSummary(null)}}><LogOut size={18}/></button></div></header>
      <div className="content">
        {page==='Dashboard'&&<><div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Welcome back, {user.full_name.split(' ')[0]}</h1><p className="muted">Your enterprise agent workspace at a glance.</p></div><span className="date-label">MVP 1 · FOUNDATION</span></div>
          <div className="metric-grid">{(summary?.metrics??[{label:'Available agents',value:4},{label:'Executions today',value:12},{label:'Pending approvals',value:0},{label:'Teams',value:1}]).map((m:any)=><div className="metric card" key={m.label}><span>{m.label}</span><strong>{m.value}</strong><small>Workspace overview</small></div>)}</div>
          <div className="section-grid"><section className="card"><div className="section-head"><div><h2>Recent activity</h2><p className="muted">Latest workspace events</p></div><span className="subtle-tag">LIVE API</span></div>{(summary?.activity??[]).map((a:any)=><div className="activity-row" key={a.title}><div className="activity-dot"/><div><b>{a.title}</b><p>{a.detail}</p></div><small>{a.when}</small></div>)}</section><section className="card"><h2>Platform foundation</h2><p className="muted">Core services available in this MVP.</p>{['Native authentication','Team identity baseline','Portal navigation','API health endpoint'].map(x=><div className="check-row" key={x}><span>✓</span>{x}</div>)}</section></div>
        </>}
        {page==='Agent Catalog'&&<><div className="page-heading"><div><p className="eyebrow">DISCOVER</p><h1>Agent Catalog</h1><p className="muted">Explore reusable agents available to your workspace.</p></div><span className="subtle-tag">DEMO DATA · MVP 2 REGISTRY</span></div><div className="toolbar"><div className="searchbox"><Search size={17}/><input placeholder="Search agents (preview only)" /></div><button className="secondary" disabled>＋ Create agent · Coming in MVP 2</button></div><div className="agent-grid">{agents.map(a=><article className="card agent-card" key={a.name}><div className="agent-icon"><Bot size={21}/></div><div className="agent-title"><h3>{a.name}</h3><span className={`status ${a.status==='Published'?'green':'amber'}`}>{a.status}</span></div><p>{a.description}</p><div className="agent-meta"><span>{a.type}</span><span>{a.version}</span></div><button className="text-button" disabled>View details <ChevronRight size={15}/></button></article>)}</div></>}
        {page==='Executions'&&<><div className="page-heading"><div><p className="eyebrow">OPERATIONS</p><h1>Executions</h1><p className="muted">Review agent execution activity across your workspace.</p></div><span className="subtle-tag">DEMO DATA · MVP 2 RUNTIME</span></div><section className="card table-card"><div className="section-head"><div><h2>Recent executions</h2><p className="muted">Illustrative records — execution service is not enabled yet.</p></div></div><div className="table-wrap"><table><thead><tr><th>Execution ID</th><th>Agent</th><th>Team</th><th>Status</th><th>Started</th></tr></thead><tbody>{executions.map(e=><tr key={e.id}><td className="mono">{e.id}</td><td>{e.agent}</td><td>{e.owner}</td><td><span className={`status ${e.status==='Succeeded'?'green':'blue'}`}>{e.status}</span></td><td>{e.time}</td></tr>)}</tbody></table></div></section></>}
      </div>
      <footer className="footer"><span>© 2026 Enterprise Agent Platform</span><span>Local environment · MVP 1</span></footer>
    </main>
  </div>
}
