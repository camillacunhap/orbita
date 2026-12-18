import { useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, ChevronDown,
  CircleHelp, Command, FileText, LayoutDashboard, LifeBuoy, Menu, MessageSquare,
  Plus, Search, Settings, Sparkles, Target, Users, Wallet, X, Zap, Clock3,
  Building2, CheckCircle2, MoreHorizontal
} from 'lucide-react';

const navigation = [
  { label: 'Visão geral', icon: LayoutDashboard },
  { label: 'CRM e clientes', icon: Users },
  { label: 'Oportunidades', icon: Target },
  { label: 'Orçamentos', icon: FileText },
  { label: 'Atendimento', icon: MessageSquare },
  { label: 'Agenda', icon: CalendarDays },
  { label: 'Financeiro', icon: Wallet },
];

const activities = [
  { initials: 'MC', color: 'violet', title: 'Mariana Costa', detail: 'Novo orçamento enviado', time: 'Há 12 min' },
  { initials: 'RL', color: 'blue', title: 'Rafael Lima', detail: 'Oportunidade movida para negociação', time: 'Há 38 min' },
  { initials: 'AS', color: 'green', title: 'Ana Souza', detail: 'Reunião confirmada na agenda', time: 'Há 1 hora' },
];

const pipeline = [
  { name: 'Novos leads', count: 18, amount: 'R$ 24.800', tone: 'purple' },
  { name: 'Em contato', count: 12, amount: 'R$ 18.450', tone: 'blue' },
  { name: 'Negociação', count: 8, amount: 'R$ 32.600', tone: 'orange' },
  { name: 'Fechamento', count: 5, amount: 'R$ 14.200', tone: 'green' },
];

function App() {
  const [active, setActive] = useState('Visão geral');
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Command size={21} strokeWidth={2.3} /></div>
          <div><strong>ÓRBITA</strong><span>ORVYA BUSINESS</span></div>
          <button className="mobile-close icon-button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X size={19}/></button>
        </div>
        <div className="workspace">
          <div className="workspace-icon"><Building2 size={17}/></div>
          <div><strong>Minha empresa</strong><span>Plano inicial</span></div>
          <ChevronDown size={15} className="muted-icon"/>
        </div>
        <div className="nav-label">MENU PRINCIPAL</div>
        <nav className="main-nav">
          {navigation.map(item => {
            const Icon = item.icon;
            return <button key={item.label} className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => { setActive(item.label); setMenuOpen(false); }}>
              <Icon size={18}/><span>{item.label}</span>{item.label === 'Atendimento' && <i className="nav-count">3</i>}
            </button>;
          })}
        </nav>
        <div className="nav-label tools-label">GESTÃO</div>
        <nav className="main-nav">
          <button className="nav-item" onClick={() => setActive('Relatórios')}><Activity size={18}/><span>Relatórios</span></button>
          <button className="nav-item" onClick={() => setActive('Automações')}><Zap size={18}/><span>Automações</span><span className="soon-dot"/></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><LifeBuoy size={17}/></div><strong>Precisa de ajuda?</strong><p>Estamos aqui para facilitar sua rotina.</p><button onClick={() => setActive('Central de ajuda')}>Acessar central <span>↗</span></button></div>
          <button className="profile"><div className="avatar profile-avatar">OC</div><div><strong>Olá, Camilla</strong><span>Administradora</span></div><MoreHorizontal size={18}/></button>
        </div>
      </aside>

      {menuOpen && <button className="mobile-backdrop" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"/>}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu size={21}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div></div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" aria-label="Notificações"><Bell size={19}/><i/></button>
            <div className="top-avatar">OC</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="live-dot"/> QUINTA-FEIRA, 18 DE DEZEMBRO</div><h1>{active === 'Visão geral' ? 'Bom dia! Vamos fazer acontecer.' : active}</h1><p>Acompanhe o que importa e mantenha sua empresa em movimento.</p></div>
            <button className="primary-button" onClick={() => setActive('Novo cadastro')}><Plus size={17}/> Novo cadastro</button>
          </section>

          <section className="insight-banner">
            <div className="insight-symbol"><Sparkles size={21}/></div>
            <div className="insight-copy"><strong>Seu negócio em órbita.</strong><span>Organize oportunidades, acompanhe resultados e descubra os próximos passos com inteligência.</span></div>
            <button onClick={() => setActive('Inteligência ÓRBITA')}>Explorar inteligência <span>→</span></button>
            <div className="banner-orbit orbit-one"/><div className="banner-orbit orbit-two"/>
          </section>

          <section className="section-heading"><div><h2>Resumo da operação</h2><p>Uma visão rápida da sua empresa</p></div><button className="period-button">Últimos 30 dias <ChevronDown size={15}/></button></section>
          <section className="metrics-grid">
            <article className="metric-card"><div className="metric-top"><span>Clientes ativos</span><span className="metric-icon purple"><Users size={18}/></span></div><div className="metric-value">128</div><div className="metric-foot"><span className="trend positive"><ArrowUpRight size={14}/> 12,8%</span><span>vs. período anterior</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>Oportunidades abertas</span><span className="metric-icon blue"><Target size={18}/></span></div><div className="metric-value">43</div><div className="metric-foot"><span className="trend positive"><ArrowUpRight size={14}/> 8,2%</span><span>vs. período anterior</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>Vendas no período</span><span className="metric-icon green"><Wallet size={18}/></span></div><div className="metric-value">R$ 24.850</div><div className="metric-foot"><span className="trend positive"><ArrowUpRight size={14}/> 18,4%</span><span>vs. período anterior</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>Taxa de conversão</span><span className="metric-icon orange"><Activity size={18}/></span></div><div className="metric-value">32,6%</div><div className="metric-foot"><span className="trend negative"><ArrowDownRight size={14}/> 2,1%</span><span>vs. período anterior</span></div></article>
          </section>

          <section className="content-grid">
            <article className="panel pipeline-panel"><div className="panel-heading"><div><h2>Funil de oportunidades</h2><p>Acompanhe cada etapa das suas vendas</p></div><button className="text-button" onClick={() => setActive('Oportunidades')}>Ver oportunidades <span>→</span></button></div><div className="pipeline-list">{pipeline.map((stage, index) => <div className="pipeline-row" key={stage.name}><div className="pipeline-name"><span className={`pipeline-dot ${stage.tone}`}/><span>{stage.name}</span></div><div className="pipeline-track"><div className={`pipeline-fill ${stage.tone}`} style={{width: `${[88,64,43,27][index]}%`}}/></div><strong>{stage.count}</strong><span className="pipeline-amount">{stage.amount}</span></div>)}</div><div className="pipeline-total"><span>Valor total em oportunidades</span><strong>R$ 90.050,00</strong></div></article>

            <article className="panel tasks-panel"><div className="panel-heading"><div><h2>O que precisa de atenção</h2><p>Pontos para não deixar passar</p></div><button className="more-button" aria-label="Mais opções"><MoreHorizontal size={19}/></button></div><div className="task-item"><div className="task-icon task-orange"><Clock3 size={17}/></div><div><strong>Orçamentos aguardando retorno</strong><span>5 clientes esperando resposta</span></div><span className="task-number">05</span></div><div className="task-item"><div className="task-icon task-blue"><CalendarDays size={17}/></div><div><strong>Compromissos de hoje</strong><span>3 reuniões na sua agenda</span></div><span className="task-number">03</span></div><div className="task-item"><div className="task-icon task-green"><CheckCircle2 size={17}/></div><div><strong>Atendimentos pendentes</strong><span>2 conversas precisam de ação</span></div><span className="task-number">02</span></div><button className="all-tasks" onClick={() => setActive('Pendências')}>Ver todas as pendências <span>→</span></button></article>
          </section>

          <section className="panel activity-panel"><div className="panel-heading"><div><h2>Atividade recente</h2><p>As últimas movimentações do seu negócio</p></div><button className="text-button" onClick={() => setActive('Atividades')}>Ver histórico <span>→</span></button></div><div className="activity-list">{activities.map(item => <div className="activity-row" key={item.title}><div className={`avatar ${item.color}`}>{item.initials}</div><div className="activity-description"><strong>{item.title}</strong><span>{item.detail}</span></div><time>{item.time}</time><MoreHorizontal size={17} className="activity-more"/></div>)}</div></section>
          <footer className="footer"><span>ÓRBITA <b>•</b> Uma plataforma Orvya</span><span>Organização que impulsiona resultados.</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
