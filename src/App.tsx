import './styles.css'

const modules = [
  'CRM e gestão de clientes',
  'Funil comercial e oportunidades',
  'Central de atendimento multicanal',
  'Orçamentos e propostas',
  'Agenda e gestão operacional',
  'Tarefas e pendências',
  'Automações',
  'Inteligência artificial',
  'Documentos e arquivos',
  'Equipes, usuários e permissões',
  'Painéis, relatórios e indicadores',
  'Integrações externas',
  'Notificações e alertas',
  'Configurações por empresa',
]

function App() {
  return (
    <main className="orbita-page">
      <header className="orbita-header">
        <a className="orbita-brand" href="/" aria-label="ÓRBITA início">
          <span className="brand-symbol">◉</span>
          <span>ÓRBITA</span>
        </a>
        <span className="brand-by">UM PRODUTO ORVYA</span>
      </header>

      <section className="hero">
        <span className="eyebrow">PLATAFORMA DE GESTÃO INTELIGENTE</span>
        <h1>Seu negócio conectado.<br /><em>Sua operação em órbita.</em></h1>
        <p>Uma plataforma para organizar clientes, vendas, atendimento e operação em um só ambiente — com inteligência, automação e controle.</p>
        <div className="status"><span className="status-dot" /> Produto em estruturação</div>
      </section>

      <section className="principles" aria-label="Princípios do ÓRBITA">
        <article><span>01</span><h2>Um ambiente para cada empresa</h2><p>Dados, pessoas e processos isolados com segurança desde a base.</p></article>
        <article><span>02</span><h2>Funciona sem depender de canais</h2><p>Use a plataforma por conta própria. Conecte WhatsApp e outros canais quando fizer sentido.</p></article>
        <article><span>03</span><h2>Inteligência com controle</h2><p>IA para apoiar a operação, com aprovação humana nos pontos críticos.</p></article>
      </section>

      <section className="modules">
        <div className="section-heading">
          <span className="eyebrow">ECOSSISTEMA ÓRBITA</span>
          <h2>14 módulos trabalhando em conjunto.</h2>
          <p>Uma plataforma configurável para diferentes tipos de negócio.</p>
        </div>
        <ol>
          {modules.map((module, index) => (
            <li key={module}><span>{String(index + 1).padStart(2, '0')}</span>{module}</li>
          ))}
        </ol>
      </section>

      <footer className="orbita-footer">
        <span>ÓRBITA <b>·</b> Uma plataforma Orvya</span>
        <span>Organização inteligente para negócios.</span>
      </footer>
    </main>
  )
}

export default App
