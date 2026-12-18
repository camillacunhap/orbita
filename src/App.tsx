import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, Bell, BriefcaseBusiness, Building2, CalendarDays,
  Check, ChevronDown, CircleHelp, Command, FileText, Filter, LayoutDashboard, LogOut,
  Menu, MessageCircle, Plus, Search, Settings2, ShieldCheck, Sparkles, Target, Users,
  X, ListTodo, Workflow, Bot, BarChart3
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from './lib/supabase'

type Workspace = { id: string; name: string; slug: string }
type Contact = {
  id: string; kind: 'person' | 'organization'; name: string; email: string | null;
  phone: string | null; relationship_status: 'lead' | 'customer' | 'contact';
  source: string | null; created_at: string
}
type Opportunity = { id: string; title: string; stage: string; amount: number; created_at: string }
type Profile = { id: string; full_name: string }

const nav = [
  { label: 'INÍCIO', items: [{ name: 'Visão geral', icon: LayoutDashboard }] },
  { label: 'RELACIONAMENTO', items: [{ name: 'CRM e clientes', icon: Users }, { name: 'Funil comercial', icon: Target }, { name: 'Atendimento', icon: MessageCircle }, { name: 'Propostas', icon: FileText }] },
  { label: 'OPERAÇÃO', items: [{ name: 'Agenda', icon: CalendarDays }, { name: 'Tarefas', icon: ListTodo }, { name: 'Automações', icon: Workflow }] },
  { label: 'INTELIGÊNCIA', items: [{ name: 'Assistente IA', icon: Bot }, { name: 'Relatórios', icon: BarChart3 }] },
]
const moduleCopy: Record<string,string> = {
  'Funil comercial':'Acompanhe cada negociação, seus responsáveis, valores e próximos passos.',
  'Atendimento':'Centralize os episódios de atendimento e o histórico de relacionamento.',
  'Propostas':'Prepare ofertas comerciais ligadas às oportunidades e aos contatos.',
  'Agenda':'Organize horários, profissionais, salas e outros recursos da operação.',
  'Tarefas':'Transforme pendências em ações com responsáveis e prazos.',
  'Automações':'Conecte eventos e rotinas para reduzir trabalho repetitivo.',
  'Assistente IA':'Uma inteligência conectada aos dados e às regras do seu negócio.',
  'Relatórios':'Entenda conversão, receita, origem dos contatos e gargalos da operação.',
  'Configurações':'Gerencie os dados e as preferências do ambiente da sua empresa.'
}
const today = new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(new Date())

export default function App() {
  const [session,setSession] = useState<any>(null)
  const [profile,setProfile] = useState<Profile|null>(null)
  const [workspace,setWorkspace] = useState<Workspace|null>(null)
  const [loading,setLoading] = useState(true)
  const [page,setPage] = useState('Visão geral')
  const [contacts,setContacts] = useState<Contact[]>([])
  const [opportunities,setOpportunities] = useState<Opportunity[]>([])
  const [query,setQuery] = useState('')
  const [showContact,setShowContact] = useState(false)
  const [saving,setSaving] = useState(false)
  const [error,setError] = useState('')
  const [mobileOpen,setMobileOpen] = useState(false)

  useEffect(()=>{
    if(!supabase){setLoading(false);return}
    supabase.auth.getSession().then(({data})=>setSession(data.session))
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>setSession(next))
    return ()=>subscription.unsubscribe()
  },[])

  useEffect(()=>{
    let alive=true
    async function load(){
      if(!session?.user){setProfile(null);setWorkspace(null);setContacts([]);setOpportunities([]);setLoading(false);return}
      setLoading(true);setError('')
      const [p,m]=await Promise.all([
        supabase!.from('profiles').select('id,full_name').eq('id',session.user.id).maybeSingle(),
        supabase!.from('workspace_members').select('workspace_id,workspaces(id,name,slug)').eq('user_id',session.user.id).eq('status','active').limit(1).maybeSingle()
      ])
      if(!alive)return
      if(p.error)setError('Não foi possível carregar seu perfil: '+p.error.message)
      setProfile(p.data||{id:session.user.id,full_name:session.user.user_metadata?.full_name||session.user.email||'Pessoa usuária'})
      const ws=(m.data as any)?.workspaces
      if(ws)setWorkspace(ws)
      else setWorkspace(null)
      setLoading(false)
    }
    load()
    return ()=>{alive=false}
  },[session])

  useEffect(()=>{
    if(!workspace)return
    let alive=true
    async function loadData(){
      const [c,o]=await Promise.all([
        supabase!.from('contacts').select('id,kind,name,email,phone,relationship_status,source,created_at').eq('workspace_id',workspace!.id).is('archived_at',null).order('created_at',{ascending:false}).limit(250),
        supabase!.from('opportunities').select('id,title,stage,amount,created_at').eq('workspace_id',workspace!.id).order('created_at',{ascending:false}).limit(100)
      ])
      if(!alive)return
      if(c.error)setError('Falha ao carregar CRM: '+c.error.message); else setContacts(c.data||[])
      if(o.error)setError('Falha ao carregar oportunidades: '+o.error.message); else setOpportunities(o.data||[])
    }
    loadData()
    return ()=>{alive=false}
  },[workspace])

  const filtered=useMemo(()=>contacts.filter(c=>[c.name,c.email||'',c.phone||''].join(' ').toLowerCase().includes(query.toLowerCase())),[contacts,query])
  const firstName=(profile?.full_name||session?.user?.email||'').trim().split(/[ @]/)[0]||'bem-vinda'

  async function signIn(email:string,password:string){
    setSaving(true);setError('')
    const {error}=await supabase!.auth.signInWithPassword({email,password})
    if(error)setError(error.message)
    setSaving(false)
  }
  async function signUp(name:string,email:string,password:string){
    setSaving(true);setError('')
    const {error}=await supabase!.auth.signUp({email,password,options:{data:{full_name:name}}})
    if(error)setError(error.message)
    else setError('Cadastro enviado. Se a confirmação de e-mail estiver ativa no Supabase, confirme seu endereço para entrar.')
    setSaving(false)
  }
  async function createWorkspace(name:string){
    if(!session?.user)return
    setSaving(true);setError('')
    const slug=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+Math.random().toString(36).slice(2,6)
    const {data,error:wsError}=await supabase!.from('workspaces').insert({name,slug,created_by:session.user.id}).select('id,name,slug').single()
    if(wsError){setError(wsError.message);setSaving(false);return}
    const {error:memberError}=await supabase!.from('workspace_members').insert({workspace_id:data.id,user_id:session.user.id,role:'owner'})
    if(memberError){setError('O ambiente foi criado, mas não foi possível concluir o vínculo de proprietária: '+memberError.message);setSaving(false);return}
    setWorkspace(data);setSaving(false)
  }
  async function addContact(values:any){
    if(!workspace||!session?.user)return
    setSaving(true);setError('')
    const {data,error}=await supabase!.from('contacts').insert({...values,workspace_id:workspace.id,created_by:session.user.id}).select('id,kind,name,email,phone,relationship_status,source,created_at').single()
    if(error)setError(error.message);else{setContacts(prev=>[data,...prev]);setShowContact(false)}
    setSaving(false)
  }
  async function signOut(){await supabase!.auth.signOut();setWorkspace(null);setPage('Visão geral')}

  if(!isSupabaseConfigured)return <SetupScreen/>
  if(loading)return <div className="loading-screen"><div className="orbita-symbol"/><span>Preparando seu espaço de trabalho…</span></div>
  if(!session)return <AuthScreen onLogin={signIn} onSignup={signUp} saving={saving} error={error}/>
  if(!workspace)return <WorkspaceSetup name={profile?.full_name||''} onCreate={createWorkspace} saving={saving} error={error} onLogout={signOut}/>

  return <div className="app-shell">
    {mobileOpen&&<button className="mobile-scrim" onClick={()=>setMobileOpen(false)} aria-label="Fechar menu"/>}
    <aside className={'sidebar '+(mobileOpen?'sidebar-open':'')}>
      <div className="brand-row"><div className="brand-mark"><span/></div><div className="brand-name">ÓRBITA<span>PLATAFORMA ORVYA</span></div><button className="icon-btn sidebar-collapse" onClick={()=>setMobileOpen(false)}><X size={17}/></button></div>
      <button className="workspace-switch"><div className="workspace-avatar">{workspace.name.slice(0,1).toUpperCase()}</div><span><b>{workspace.name}</b><small>Ambiente da empresa</small></span><ChevronDown size={15}/></button>
      <div className="nav-scroll">{nav.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item=><button key={item.name} className={'nav-item '+(page===item.name?'active':'')} onClick={()=>{setPage(item.name);setMobileOpen(false)}}><item.icon size={17}/><span>{item.name}</span></button>)}</div>)}</div>
      <div className="sidebar-bottom"><button className={'nav-item '+(page==='Configurações'?'active':'')} onClick={()=>setPage('Configurações')}><Settings2 size={17}/><span>Configurações</span></button><div className="profile-row"><div className="profile-avatar">{firstName.slice(0,1).toUpperCase()}</div><span><b>{profile?.full_name||'Minha conta'}</b><small>Proprietária</small></span><button className="icon-btn" title="Sair" onClick={signOut}><LogOut size={16}/></button></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(true)}><Menu size={19}/></button><span>ÓRBITA</span><span className="crumb-sep">/</span><b>{page}</b></div><div className="topbar-actions"><span className="today-label">{today}</span><button className="icon-btn notification-btn" title="Notificações"><Bell size={18}/></button><div className="top-avatar">{firstName.slice(0,1).toUpperCase()}</div></div></header>
      <div className="page-content">
        {error&&<div className="error-banner"><span>{error}</span><button onClick={()=>setError('')}><X size={15}/></button></div>}
        {page==='Visão geral'?<Dashboard contacts={contacts} opportunities={opportunities} name={firstName} setPage={setPage}/>:page==='CRM e clientes'?<CRM contacts={filtered} total={contacts.length} query={query} setQuery={setQuery} onNew={()=>setShowContact(true)}/>:page==='Funil comercial'?<Opportunities opportunities={opportunities}/>:<ModulePage page={page}/>}
        <footer className="app-footer"><span>ÓRBITA <i>·</i> Uma plataforma ORVYA</span><span>Seus dados pertencem à sua empresa.</span></footer>
      </div>
    </main>
    {showContact&&<ContactModal onClose={()=>setShowContact(false)} onSave={addContact} saving={saving}/>}
  </div>
}

function SetupScreen(){return <div className="auth-shell"><div className="auth-card"><Brand/><div className="eyebrow">CONFIGURAÇÃO NECESSÁRIA</div><h1>Vamos conectar seu ÓRBITA.</h1><p>O endereço e a chave pública do projeto Supabase precisam estar configurados no ambiente de publicação. Nenhuma chave secreta deve ser colocada aqui.</p><div className="setup-code">VITE_SUPABASE_URL<br/>VITE_SUPABASE_ANON_KEY</div><small>As variáveis são configuradas no ambiente de build do Cloudflare.</small></div></div>}
function Brand(){return <div className="auth-brand"><div className="brand-mark"><span/></div><div className="brand-name">ÓRBITA<span>PLATAFORMA ORVYA</span></div></div>}
function AuthScreen({onLogin,onSignup,saving,error}:any){
  const [mode,setMode]=useState<'login'|'signup'>('login');const [name,setName]=useState('');const [email,setEmail]=useState('');const [password,setPassword]=useState('')
  function submit(e:FormEvent){e.preventDefault();mode==='login'?onLogin(email,password):onSignup(name,email,password)}
  return <div className="auth-shell"><div className="auth-aside"><Brand/><div className="auth-art"><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-core"><Sparkles size={30}/></div></div><div><div className="eyebrow">GESTÃO INTELIGENTE</div><h2>Seu negócio conectado.<br/>Sua rotina em movimento.</h2><p>Relacionamento, vendas e operação em um só lugar.</p></div><span className="auth-foot">ORVYA · TECNOLOGIA PARA FAZER ACONTECER</span></div><div className="auth-main"><div className="auth-card"><div className="mobile-brand"><Brand/></div><div className="eyebrow">{mode==='login'?'BEM-VINDA DE VOLTA':'COMECE POR AQUI'}</div><h1>{mode==='login'?'Acesse seu ÓRBITA':'Crie sua conta'}</h1><p>{mode==='login'?'Entre para continuar cuidando do seu negócio.':'Seu espaço de trabalho começa com seus dados de acesso.'}</p><form onSubmit={submit}>{mode==='signup'&&<label>Seu nome<input value={name} onChange={e=>setName(e.target.value)} required placeholder="Como podemos chamar você?"/></label>}<label>E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="voce@empresa.com"/></label><label>Senha<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} placeholder="Mínimo de 6 caracteres"/></label><button className="primary-btn auth-submit" disabled={saving}>{saving?'Aguarde…':mode==='login'?'Entrar no ÓRBITA':'Criar minha conta'}<ArrowRight size={16}/></button></form>{error&&<div className="form-message">{error}</div>}<div className="auth-switch">{mode==='login'?'Ainda não tem uma conta?':'Já tem uma conta?'} <button onClick={()=>{setMode(mode==='login'?'signup':'login')}}>{mode==='login'?'Criar conta':'Fazer login'}</button></div><div className="auth-security"><ShieldCheck size={15}/> Ambiente privado por empresa</div></div></div></div>
}
function WorkspaceSetup({name,onCreate,saving,error,onLogout}:any){const [workspaceName,setWorkspaceName]=useState('');return <div className="auth-shell"><div className="auth-card workspace-card"><Brand/><div className="eyebrow">PRIMEIRO PASSO</div><h1>Crie o espaço da sua empresa.</h1><p>Este será o ambiente privado onde sua equipe organizará clientes, vendas e operação.</p><form onSubmit={e=>{e.preventDefault();onCreate(workspaceName)}}><label>Nome da empresa ou negócio<input value={workspaceName} onChange={e=>setWorkspaceName(e.target.value)} required minLength={2} placeholder="Ex.: Estúdio Aurora"/></label><button className="primary-btn auth-submit" disabled={saving}>{saving?'Criando…':'Criar meu ambiente'}<ArrowRight size={16}/></button></form>{error&&<div className="form-message">{error}</div>}<button className="text-btn logout-link" onClick={onLogout}>Sair da conta</button></div></div>}
function Dashboard({contacts,opportunities,name,setPage}:any){
 const leads=contacts.filter((c:Contact)=>c.relationship_status==='lead').length;const clients=contacts.filter((c:Contact)=>c.relationship_status==='customer').length;const total=opportunities.reduce((s:number,o:Opportunity)=>s+Number(o.amount||0),0)
 return <section className="content-section"><div className="welcome-row"><div><div className="eyebrow">{today.toUpperCase()}</div><h1>Olá, {name} <span>✦</span></h1><p>Veja o que está acontecendo no seu negócio.</p></div><button className="primary-btn" onClick={()=>setPage('CRM e clientes')}><Plus size={16}/> Novo contato</button></div><div className="hero-banner"><div className="hero-orbit"><div className="hero-core"><Sparkles size={25}/></div></div><div className="hero-copy"><span>INTELIGÊNCIA ÓRBITA</span><h2>Clareza para cada movimento.</h2><p>Conecte relacionamento, oportunidades e rotina para conduzir seu negócio com mais tranquilidade.</p></div><div className="hero-decoration"/></div><div className="section-title-row"><div><h2>Visão geral</h2><p>Indicadores do seu ambiente, atualizados com seus dados.</p></div></div><div className="stats-row"><Stat label="Contatos" value={contacts.length} caption="Na sua base" icon={Users}/><Stat label="Leads" value={leads} caption="Em relacionamento" icon={Target}/><Stat label="Clientes" value={clients} caption="Com primeiro pagamento registrado" icon={BriefcaseBusiness}/><Stat label="Oportunidades" value={opportunities.length} caption={total.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})+' em valores cadastrados'} icon={Activity}/></div><div className="dashboard-grid"><div className="panel"><div className="panel-heading"><div><h3>Contatos recentes</h3><p>Últimos cadastros da sua empresa.</p></div><button className="text-btn" onClick={()=>setPage('CRM e clientes')}>Abrir CRM <ArrowRight size={13}/></button></div>{contacts.slice(0,5).map((c:Contact)=><div className="recent-row" key={c.id}><div className="contact-avatar">{c.kind==='organization'?<Building2 size={16}/>:c.name.slice(0,1).toUpperCase()}</div><div className="recent-name"><b>{c.name}</b><small>{c.email||c.phone||'Sem contato informado'}</small></div><Status value={c.relationship_status}/></div>)}{contacts.length===0&&<Empty title="Sua base começa aqui" text="Cadastre seu primeiro contato para começar a organizar relacionamentos." action="Cadastrar contato" onClick={()=>setPage('CRM e clientes')}/>}</div><div className="panel"><div className="panel-heading"><div><h3>Comece por aqui</h3><p>Organize sua operação por etapas.</p></div><Sparkles size={17}/></div><div className="guide-item"><span>01</span><div><b>Cadastre seus contatos</b><small>Reúna pessoas e empresas em uma base única.</small></div></div><div className="guide-item"><span>02</span><div><b>Registre oportunidades</b><small>Acompanhe cada negociação sem duplicar clientes.</small></div></div><div className="guide-item"><span>03</span><div><b>Organize próximos passos</b><small>Conecte tarefas, agenda e atendimento.</small></div></div></div></div></section>
}
function Stat({label,value,caption,icon:Icon}:any){return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={17}/></div></div><div className="stat-value">{value}</div><div className="stat-caption">{caption}</div></div>}
function Status({value}:any){const labels:any={lead:'Lead',customer:'Cliente',contact:'Contato'};return <span className={'status-pill '+value}><i/>{labels[value]||value}</span>}
function CRM({contacts,total,query,setQuery,onNew}:any){return <section className="content-section"><div className="page-heading"><div><div className="eyebrow">RELACIONAMENTO</div><h1>CRM e clientes</h1><p>Pessoas e empresas em uma base organizada, com histórico preservado.</p></div><button className="primary-btn" onClick={onNew}><Plus size={16}/> Adicionar contato</button></div><div className="crm-summary"><div><b>{total}</b><span>contatos cadastrados</span></div><div><b>{contacts.filter((c:Contact)=>c.relationship_status==='lead').length}</b><span>leads nesta busca</span></div><div><b>{contacts.filter((c:Contact)=>c.relationship_status==='customer').length}</b><span>clientes nesta busca</span></div></div><div className="table-card"><div className="table-toolbar"><div><h2>Todos os contatos</h2><p>Cadastros pertencentes a este ambiente.</p></div><div className="toolbar-actions"><div className="table-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar nome, e-mail ou telefone"/></div><button className="outline-btn"><Filter size={14}/> Filtros</button></div></div><div className="table-wrap"><table><thead><tr><th>NOME</th><th>TIPO</th><th>E-MAIL</th><th>TELEFONE</th><th>RELACIONAMENTO</th></tr></thead><tbody>{contacts.map((c:Contact)=><tr key={c.id}><td><div className="contact-cell"><div className={'contact-avatar '+(c.kind==='organization'?'company-avatar':'')}>{c.kind==='organization'?<Building2 size={16}/>:c.name.slice(0,1).toUpperCase()}</div><b>{c.name}</b></div></td><td>{c.kind==='person'?'Pessoa':'Empresa'}</td><td>{c.email||'—'}</td><td>{c.phone||'—'}</td><td><Status value={c.relationship_status}/></td></tr>)}{contacts.length===0&&<tr><td colSpan={5}><Empty title="Nenhum contato por aqui ainda" text="Adicione uma pessoa ou empresa para iniciar sua base." action="Adicionar contato" onClick={onNew}/></td></tr>}</tbody></table></div><div className="table-footer"><span>Exibindo <b>{contacts.length}</b> de <b>{total}</b> contatos</span><span>Dados sincronizados com seu ambiente</span></div></div><div className="crm-note"><ShieldCheck size={16}/> Seus contatos são privados deste ambiente. Uma pessoa pode ter vínculos com diferentes empresas sem precisar de cadastros duplicados.</div></section>}
function Opportunities({opportunities}:any){return <section className="content-section"><div className="page-heading"><div><div className="eyebrow">RELACIONAMENTO</div><h1>Funil comercial</h1><p>Uma oportunidade representa uma negociação específica, não um novo cadastro de pessoa.</p></div></div><div className="panel"><div className="panel-heading"><div><h3>Oportunidades</h3><p>Negociações registradas neste ambiente.</p></div></div>{opportunities.length?opportunities.map((o:Opportunity)=><div className="recent-row" key={o.id}><div className="contact-avatar"><Target size={16}/></div><div className="recent-name"><b>{o.title}</b><small>{o.stage}</small></div><strong>{Number(o.amount).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</strong></div>):<Empty title="Nenhuma oportunidade cadastrada" text="O funil está preparado para receber negociações vinculadas aos seus contatos."/>}</div></section>}
function ModulePage({page}:any){return <section className="content-section"><div className="page-heading"><div><div className="eyebrow">ÓRBITA · OPERAÇÃO</div><h1>{page}</h1><p>{moduleCopy[page]||'Configure e acompanhe esta área do seu negócio.'}</p></div></div><div className="module-workspace"><div className="module-icon"><Command size={23}/></div><h2>{page} faz parte do seu ambiente.</h2><p>Esta área está na estrutura do ÓRBITA e será conectada aos dados reais na próxima etapa de construção. Não há dados fictícios sendo apresentados como atividade da sua empresa.</p><span className="module-status"><span/> Em construção</span></div></section>}
function Empty({title,text,action,onClick}:any){return <div className="empty-state"><div className="empty-symbol"><Users size={19}/></div><b>{title}</b><span>{text}</span>{action&&<button className="text-btn" onClick={onClick}>{action} <ArrowRight size={13}/></button>}</div>}
function ContactModal({onClose,onSave,saving}:any){
 const [kind,setKind]=useState<'person'|'organization'>('person');const [name,setName]=useState('');const [email,setEmail]=useState('');const [phone,setPhone]=useState('');const [status,setStatus]=useState('lead');const [source,setSource]=useState('')
 function submit(e:FormEvent){e.preventDefault();onSave({kind,name:name.trim(),email:email.trim()||null,phone:phone.trim()||null,relationship_status:status,source:source.trim()||null})}
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div className="modal-card"><div className="modal-heading"><div><div className="eyebrow">CRM · NOVO CADASTRO</div><h2>Adicionar contato</h2><p>Cadastre a pessoa ou empresa uma única vez.</p></div><button className="icon-btn" onClick={onClose}><X size={18}/></button></div><form onSubmit={submit}><div className="kind-switch"><button type="button" className={kind==='person'?'selected':''} onClick={()=>setKind('person')}><Users size={15}/> Pessoa</button><button type="button" className={kind==='organization'?'selected':''} onClick={()=>setKind('organization')}><Building2 size={15}/> Empresa</button></div><label>{kind==='person'?'Nome completo':'Nome da empresa'}<input value={name} onChange={e=>setName(e.target.value)} required placeholder={kind==='person'?'Nome e sobrenome':'Razão social ou nome fantasia'}/></label><div className="form-grid"><label>E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@exemplo.com"/></label><label>Telefone<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="(00) 00000-0000"/></label></div><div className="form-grid"><label>Relacionamento<select value={status} onChange={e=>setStatus(e.target.value)}><option value="lead">Lead</option><option value="customer">Cliente</option><option value="contact">Contato</option></select></label><label>Origem<input value={source} onChange={e=>setSource(e.target.value)} placeholder="Indicação, Instagram…"/></label></div><div className="modal-actions"><button type="button" className="outline-btn" onClick={onClose}>Cancelar</button><button className="primary-btn" disabled={saving}>{saving?'Salvando…':'Salvar contato'}<Check size={15}/></button></div></form></div></div>
}
