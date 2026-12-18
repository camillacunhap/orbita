import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown,
  CircleHelp, Clock3, Command, Download, Filter, LayoutDashboard, ListTodo, Menu,
  MessageCircle, MoreHorizontal, Plus, Search, Settings2, Sparkles, Target,
  Users, X, Building2, Mail, Phone, SlidersHorizontal, BriefcaseBusiness,
  FileText, Workflow, BarChart3, Bot, ShieldCheck, PanelLeftClose
} from 'lucide-react'

type ContactStatus = 'Lead' | 'Cliente' | 'Contato'
type ContactType = 'Pessoa' | 'Empresa'
type Contact = {
  id: string; name: string; type: ContactType; email: string; phone: string;
  company: string; status: ContactStatus; source: string; updatedAt: string
}

const initialContacts: Contact[] = [
  { id:'c1', name:'Mariana Oliveira', type:'Pessoa', email:'mariana@email.com', phone:'(11) 99912-3456', company:'', status:'Lead', source:'WhatsApp', updatedAt:'Hoje, 10:42' },
  { id:'c2', name:'Estúdio Aurora', type:'Empresa', email:'contato@aurora.com.br', phone:'(11) 3456-7890', company:'', status:'Cliente', source:'Indicação', updatedAt:'Hoje, 09:18' },
  { id:'c3', name:'Rafael Mendes', type:'Pessoa', email:'rafael@email.com', phone:'(11) 98876-5432', company:'Estúdio Aurora', status:'Cliente', source:'Indicação', updatedAt:'Ontem' },
  { id:'c4', name:'Beatriz Costa', type:'Pessoa', email:'bia.costa@email.com', phone:'(21) 97777-1212', company:'', status:'Lead', source:'Instagram', updatedAt:'Ontem' },
  { id:'c5', name:'Grupo Horizonte', type:'Empresa', email:'compras@horizonte.com.br', phone:'(31) 3333-2222', company:'', status:'Contato', source:'Site', updatedAt:'12 dez' },
  { id:'c6', name:'Lucas Ferreira', type:'Pessoa', email:'lucas@email.com', phone:'(11) 96666-4321', company:'Grupo Horizonte', status:'Contato', source:'WhatsApp', updatedAt:'11 dez' },
]

const navGroups = [
  { label:'VISÃO GERAL', items:[['Visão geral',LayoutDashboard],['CRM e clientes',Users],['Funil comercial',Target]] },
  { label:'OPERAÇÃO', items:[['Atendimento',MessageCircle],['Agenda',CalendarDays],['Tarefas',ListTodo],['Propostas',FileText]] },
  { label:'INTELIGÊNCIA', items:[['Automações',Workflow],['Assistente IA',Bot],['Relatórios',BarChart3]] },
]
const statusClass = (s:ContactStatus) => s.toLowerCase()
const today = new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})

function App() {
  const [page,setPage] = useState('Visão geral')
  const [contacts,setContacts] = useState<Contact[]>(initialContacts)
  const [query,setQuery] = useState('')
  const [statusFilter,setStatusFilter] = useState('Todos')
  const [showModal,setShowModal] = useState(false)
  const [editing,setEditing] = useState<Contact|null>(null)
  const [mobileNav,setMobileNav] = useState(false)
  const [notice,setNotice] = useState('')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('orbita-demo-contacts')
      if (saved) setContacts(JSON.parse(saved))
    } catch { /* keep demo seed */ }
  }, [])
  useEffect(() => {
    try { localStorage.setItem('orbita-demo-contacts',JSON.stringify(contacts)) } catch { /* browser storage unavailable */ }
  },[contacts])

  const filtered = useMemo(() => contacts.filter(c => {
    const q=query.trim().toLowerCase()
    const matches = !q || [c.name,c.email,c.phone,c.company].some(v=>v.toLowerCase().includes(q))
    return matches && (statusFilter==='Todos' || c.status===statusFilter)
  }),[contacts,query,statusFilter])

  const openNew = () => { setEditing(null); setShowModal(true) }
  const openEdit = (c:Contact) => { setEditing(c); setShowModal(true) }
  const saveContact = (c:Contact) => {
    setContacts(prev => editing ? prev.map(x=>x.id===c.id?c:x) : [c,...prev])
    setShowModal(false); setEditing(null); setNotice(editing?'Contato atualizado':'Contato adicionado')
    window.setTimeout(()=>setNotice(''),2600)
  }
  const exportCsv = () => {
    const rows=[['Nome','Tipo','E-mail','Telefone','Empresa','Situação','Origem'],...filtered.map(c=>[c.name,c.type,c.email,c.phone,c.company,c.status,c.source])]
    const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\n')
    const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'})
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='orbita-contatos-demo.csv'; a.click(); URL.revokeObjectURL(url)
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?'sidebar-open':''}`}>
      <div className="brand-row"><div className="brand-mark"><span/></div><div className="brand-name">ÓRBITA<span>by ORVYA</span></div><button className="icon-btn sidebar-collapse" aria-label="Fechar menu" onClick={()=>setMobileNav(false)}><PanelLeftClose size={18}/></button></div>
      <button className="workspace-switch"><div className="workspace-avatar">A</div><span><b>Ateliê Aurora</b><small>Ambiente de demonstração</small></span><ChevronDown size={15}/></button>
      <div className="nav-scroll">{navGroups.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([label,Icon]:any)=><button key={label} className={`nav-item ${page===label?'active':''}`} onClick={()=>{setPage(label);setMobileNav(false)}}><Icon size={18}/><span>{label}</span>{label==='CRM e clientes'&&<span className="nav-count">{contacts.length}</span>}</button>)}</div>)}</div>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><b>Seu negócio, em órbita.</b><p>Organize sua operação em um só lugar.</p><button onClick={()=>setPage('Assistente IA')}>Conhecer o assistente <span>→</span></button></div><button className="nav-item" onClick={()=>setPage('Configurações')}><Settings2 size={18}/><span>Configurações</span></button><div className="profile-row"><div className="profile-avatar">CA</div><span><b>Camila Admin</b><small>Administradora</small></span><MoreHorizontal size={18}/></div></div>
    </aside>
    {mobileNav&&<button className="mobile-scrim" onClick={()=>setMobileNav(false)} aria-label="Fechar menu"/>}
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="icon-btn mobile-menu" onClick={()=>setMobileNav(true)} aria-label="Abrir menu"><Menu size={20}/></button><span className="crumb">Workspace</span><span className="crumb-sep">/</span><b>{page}</b></div><div className="topbar-actions"><div className="search-global"><Search size={16}/><input placeholder="Buscar em tudo..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn notification-btn" aria-label="Notificações"><Bell size={18}/><i/></button><div className="top-avatar">CA</div></div></header>
      <div className="page-content">
        <div className="demo-banner"><span className="demo-pulse"/><b>AMBIENTE DE DEMONSTRAÇÃO</b><span>Dados fictícios salvos apenas neste navegador. Ainda não há sincronização com o banco de dados.</span></div>
        {page==='Visão geral' ? <Dashboard contacts={contacts} setPage={setPage} onNew={openNew}/> :
          page==='CRM e clientes' ? <section className="content-section">
            <div className="page-heading"><div><div className="eyebrow">RELACIONAMENTO</div><h1>CRM e clientes</h1><p>Seus contatos, empresas e relacionamentos em um só lugar.</p></div><button className="primary-btn" onClick={openNew}><Plus size={17}/> Novo contato</button></div>
            <div className="stats-row">
              <StatCard label="Todos os contatos" value={contacts.length.toString()} icon={Users} tone="violet" caption="Pessoas e empresas"/>
              <StatCard label="Leads" value={contacts.filter(c=>c.status==='Lead').length.toString()} icon={Target} tone="blue" caption="Em negociação"/>
              <StatCard label="Clientes" value={contacts.filter(c=>c.status==='Cliente').length.toString()} icon={BriefcaseBusiness} tone="green" caption="Com pagamento registrado"/>
              <StatCard label="Empresas" value={contacts.filter(c=>c.type==='Empresa').length.toString()} icon={Building2} tone="amber" caption="Organizações cadastradas"/>
            </div>
            <div className="table-card">
              <div className="table-toolbar"><div><h2>Base de contatos</h2><p>Visualize e gerencie seus relacionamentos.</p></div><div className="toolbar-actions"><div className="table-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar contato..."/><kbd>/</kbd></div><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} aria-label="Filtrar por situação"><option>Todos</option><option>Lead</option><option>Cliente</option><option>Contato</option></select><button className="outline-btn" onClick={exportCsv}><Download size={16}/><span>Exportar</span></button></div></div>
              <div className="table-wrap"><table><thead><tr><th>CONTATO</th><th>TIPO</th><th>EMPRESA</th><th>SITUAÇÃO</th><th>ORIGEM</th><th>ATUALIZAÇÃO</th><th/></tr></thead><tbody>{filtered.map(c=><tr key={c.id} onClick={()=>openEdit(c)}><td><div className="contact-cell"><div className={`contact-avatar ${c.type==='Empresa'?'company-avatar':''}`}>{c.type==='Empresa'?<Building2 size={17}/>:c.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</div><div><b>{c.name}</b><small>{c.email||c.phone||'Sem informação de contato'}</small></div></div></td><td><span className="type-label">{c.type}</span></td><td>{c.company||<span className="muted">—</span>}</td><td><span className={`status-pill ${statusClass(c.status)}`}><i/>{c.status}</span></td><td>{c.source}</td><td className="muted">{c.updatedAt}</td><td><button className="row-more" onClick={e=>{e.stopPropagation();openEdit(c)}} aria-label="Editar contato"><MoreHorizontal size={18}/></button></td></tr>)}
                {filtered.length===0&&<tr><td colSpan={7}><div className="empty-state"><Search size={24}/><b>Nenhum contato encontrado</b><span>Tente ajustar sua busca ou os filtros.</span></div></td></tr>}</tbody></table></div>
              <div className="table-footer"><span>Mostrando <b>{filtered.length}</b> de <b>{contacts.length}</b> contatos</span><span>Atualizado agora</span></div>
            </div>
            <div className="crm-note"><ShieldCheck size={17}/><span>O cadastro de pessoas e empresas é separado dos negócios. Uma pessoa pode participar de várias oportunidades sem precisar de outro cadastro.</span></div>
          </section> :
          <ModulePlaceholder page={page} onNew={openNew} setPage={setPage}/>}
        <footer className="app-footer"><span>ÓRBITA <i>·</i> Uma plataforma ORVYA</span><span>Organização inteligente para negócios.</span></footer>
      </div>
    </main>
    {showModal&&<ContactModal initial={editing} contacts={contacts} onClose={()=>setShowModal(false)} onSave={saveContact}/>}
    {notice&&<div className="toast"><Check size={17}/>{notice}</div>}
  </div>
}

function StatCard({label,value,icon:Icon,tone,caption}:any){return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className={`stat-icon ${tone}`}><Icon size={18}/></div></div><div className="stat-value">{value}</div><div className="stat-caption">{caption}</div></div>}

function Dashboard({contacts,setPage,onNew}:any){
  const leads=contacts.filter((c:Contact)=>c.status==='Lead').length
  const clients=contacts.filter((c:Contact)=>c.status==='Cliente').length
  return <section className="content-section">
    <div className="welcome-row"><div><div className="eyebrow">SEXTA-FEIRA, {today.toUpperCase()}</div><h1>Bom dia, Camila <span>☀️</span></h1><p>Veja o que está acontecendo no seu negócio hoje.</p></div><button className="primary-btn" onClick={onNew}><Plus size={17}/> Adicionar contato</button></div>
    <div className="ai-banner"><div className="ai-orbit"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core"><Sparkles size={23}/></div></div><div className="ai-copy"><span>INTELIGÊNCIA ÓRBITA</span><h2>Seu negócio em movimento.</h2><p>O espaço do assistente inteligente está preparado para conectar dados, atendimento e decisões da sua operação.</p></div><button onClick={()=>setPage('Assistente IA')}>Explorar assistente <span>→</span></button><div className="banner-glow"/></div>
    <div className="section-title-row"><div><h2>Visão geral</h2><p>Um resumo da sua operação.</p></div><span className="period-select">Últimos 30 dias <ChevronDown size={14}/></span></div>
    <div className="stats-row dashboard-stats"><StatCard label="Contatos cadastrados" value={String(contacts.length)} icon={Users} tone="violet" caption="Na sua base de relacionamento"/><StatCard label="Leads em andamento" value={String(leads)} icon={Target} tone="blue" caption="Acompanhe suas oportunidades"/><StatCard label="Clientes" value={String(clients)} icon={BriefcaseBusiness} tone="green" caption="Relacionamentos convertidos"/><StatCard label="Atividades pendentes" value="03" icon={Clock3} tone="amber" caption="Itens de demonstração"/> </div>
    <div className="dashboard-grid"><div className="panel recent-panel"><div className="panel-heading"><div><h3>Contatos recentes</h3><p>Últimas movimentações na sua base.</p></div><button className="text-btn" onClick={()=>setPage('CRM e clientes')}>Ver todos →</button></div>{contacts.slice(0,4).map((c:Contact)=><div className="recent-row" key={c.id}><div className="contact-avatar">{c.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</div><div className="recent-name"><b>{c.name}</b><small>{c.company||c.source}</small></div><span className={`status-pill ${statusClass(c.status)}`}><i/>{c.status}</span></div>)}</div><div className="panel activity-panel"><div className="panel-heading"><div><h3>Atividade da operação</h3><p>Resumo ilustrativo do ambiente.</p></div><Activity size={18} className="muted-icon"/></div><div className="activity-item"><div className="activity-icon purple"><Users size={16}/></div><div><b>Base de contatos</b><p>{contacts.length} registros disponíveis neste navegador.</p><small>AGORA</small></div></div><div className="activity-item"><div className="activity-icon green"><ArrowUpRight size={16}/></div><div><b>Relacionamentos com clientes</b><p>{clients} contatos classificados como clientes.</p><small>AGORA</small></div></div><div className="activity-item"><div className="activity-icon amber"><Target size={16}/></div><div><b>Leads para acompanhar</b><p>{leads} contatos ainda em qualificação.</p><small>AGORA</small></div></div></div></div>
    <div className="quick-actions"><button onClick={onNew}><Plus size={17}/> Novo contato</button><button onClick={()=>setPage('Funil comercial')}><Target size={17}/> Ver oportunidades</button><button onClick={()=>setPage('Agenda')}><CalendarDays size={17}/> Abrir agenda</button><button onClick={()=>setPage('Tarefas')}><ListTodo size={17}/> Minhas tarefas</button></div>
  </section>
}

function ModulePlaceholder({page,onNew,setPage}:any){
 const descriptions:any={'Funil comercial':'Acompanhe cada negociação, da primeira conversa ao fechamento.','Atendimento':'Centralize conversas e acompanhe a experiência dos seus clientes.','Agenda':'Organize compromissos, horários e recursos da sua operação.','Tarefas':'Transforme pendências em ações acompanháveis.','Propostas':'Crie propostas comerciais e acompanhe aprovações.','Automações':'Conecte etapas e reduza tarefas repetitivas.','Assistente IA':'Uma inteligência conectada à rotina do seu negócio.','Relatórios':'Indicadores para entender sua operação e tomar decisões.','Configurações':'Personalize o ambiente de trabalho da sua empresa.'}
 const icons:any={'Funil comercial':Target,'Atendimento':MessageCircle,'Agenda':CalendarDays,'Tarefas':ListTodo,'Propostas':FileText,'Automações':Workflow,'Assistente IA':Bot,'Relatórios':BarChart3,'Configurações':Settings2}
 const Icon=icons[page]||Command
 return <section className="content-section module-empty"><div className="module-icon"><Icon size={25}/></div><div className="eyebrow">MÓDULO ÓRBITA</div><h1>{page}</h1><p>{descriptions[page]||'Este espaço faz parte da plataforma ÓRBITA.'}</p><div className="module-status"><span/> Módulo em construção</div><div className="module-preview"><div className="preview-line"/><div className="preview-line short"/><div className="preview-grid"><span/><span/><span/></div><div className="preview-line"/></div><button className="outline-btn" onClick={()=>setPage('CRM e clientes')}>Voltar ao CRM</button></section>
}

function ContactModal({initial,contacts,onClose,onSave}:any){
 const [name,setName]=useState(initial?.name||'')
 const [type,setType]=useState<ContactType>(initial?.type||'Pessoa')
 const [email,setEmail]=useState(initial?.email||'')
 const [phone,setPhone]=useState(initial?.phone||'')
 const [company,setCompany]=useState(initial?.company||'')
 const [status,setStatus]=useState<ContactStatus>(initial?.status||'Lead')
 const [source,setSource]=useState(initial?.source||'Manual')
 const [error,setError]=useState('')
 const submit=(e:any)=>{e.preventDefault();if(!name.trim()){setError('Informe o nome do contato.');return}
 const duplicate=contacts.find((c:Contact)=>c.id!==initial?.id&&((email&&c.email.toLowerCase()===email.trim().toLowerCase())||(phone&&c.phone.replace(/\\D/g,'')===phone.replace(/\\D/g,''))))
 if(duplicate){setError(`Atenção: já existe um cadastro com telefone ou e-mail semelhante (${duplicate.name}). Revise antes de continuar.`);return}
 onSave({id:initial?.id||'c'+Date.now(),name:name.trim(),type,email:email.trim(),phone:phone.trim(),company:company.trim(),status,source,updatedAt:'Agora'})}
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><form className="contact-modal" onSubmit={submit}><div className="modal-head"><div><div className="eyebrow">BASE DE RELACIONAMENTO</div><h2>{initial?'Editar contato':'Novo contato'}</h2><p>Cadastre uma pessoa ou organização.</p></div><button type="button" className="icon-btn" onClick={onClose}><X size={20}/></button></div><div className="type-toggle"><button type="button" className={type==='Pessoa'?'selected':''} onClick={()=>setType('Pessoa')}><Users size={16}/> Pessoa</button><button type="button" className={type==='Empresa'?'selected':''} onClick={()=>setType('Empresa')}><Building2 size={16}/> Empresa</button></div><label className="field-label">Nome {type==='Empresa'?'da empresa':'completo'}<input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder={type==='Empresa'?'Ex.: Empresa Horizonte':'Ex.: Mariana Oliveira'}/></label><div className="form-two"><label className="field-label">E-mail<div className="field-icon"><Mail size={15}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@exemplo.com"/></div></label><label className="field-label">Telefone<div className="field-icon"><Phone size={15}/><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="(00) 00000-0000"/></div></label></div><label className="field-label">Organização vinculada <span className="optional">Opcional</span><input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Nome da empresa"/></label><div className="form-two"><label className="field-label">Situação<select value={status} onChange={e=>setStatus(e.target.value as ContactStatus)}><option>Lead</option><option>Cliente</option><option>Contato</option></select></label><label className="field-label">Origem<select value={source} onChange={e=>setSource(e.target.value)}><option>Manual</option><option>WhatsApp</option><option>Instagram</option><option>Site</option><option>Indicação</option><option>Importação</option></select></label></div>{error&&<div className="form-error">{error}</div>}<div className="modal-foot"><button type="button" className="outline-btn" onClick={onClose}>Cancelar</button><button type="submit" className="primary-btn"><Check size={16}/>{initial?'Salvar alterações':'Adicionar contato'}</button></div><p className="modal-disclaimer">Demonstração: os dados ficam armazenados somente neste navegador.</p></form></div>
}

export default App
