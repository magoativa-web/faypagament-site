import { useState, type ReactNode } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  Check,
  ClipboardList,
  Clock3,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  MessageCircle,
  PieChart,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { CONTATO, GESTOR_URL, LINKS, MOSTRAR_CONTATO, PLANOS } from './config'
import { Logo } from './Logo'

/* -------------------------------------------------------------------------- */
/*  Header                                                                    */
/* -------------------------------------------------------------------------- */

function Header(): ReactNode {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#topo" aria-label="FayPagament — início">
          <Logo />
        </a>

        <nav className={`site-nav${open ? ' site-nav--open' : ''}`} aria-label="Navegação principal">
          <a href="#servico" onClick={() => setOpen(false)}>O serviço</a>
          <a href="#recursos" onClick={() => setOpen(false)}>Recursos</a>
          <a href="#planos" onClick={() => setOpen(false)}>Planos</a>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
        </nav>

        <div className="header-actions">
          <a className="btn btn--ghost" href={LINKS.entrar} target="_blank" rel="noreferrer">Entrar</a>
          <a className="btn btn--primary" href={LINKS.cadastro} target="_blank" rel="noreferrer">Cadastro</a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function Hero(): ReactNode {
  return (
    <section className="hero" id="topo">
      <div className="container hero__grid">
        <div>
          <span className="badge"><span className="badge__dot" /> Gestão inteligente de cobranças</span>
          <h1>
            Sua carteira de empréstimos <span>organizada e recebendo no tempo certo.</span>
          </h1>
          <p className="hero__lead">
            Cadastre clientes, contratos e parcelas, acompanhe cada recebimento e deixe o
            WhatsApp lembrar seus devedores automaticamente. Tudo em um só lugar.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href={LINKS.cadastro} target="_blank" rel="noreferrer">
              Começar agora <ArrowRight size={17} />
            </a>
            <a className="btn btn--ghost btn--lg" href="#planos">Ver planos</a>
          </div>
          <div className="hero__trust">
            <span><strong>Sem fidelidade</strong> no plano mensal</span>
            <span><strong>WhatsApp</strong> integrado</span>
            <span><strong>Dados</strong> sempre seus</span>
          </div>
        </div>

        <div className="mockup" aria-hidden="true">
          <div className="mockup__bar"><i /><i /><i /><span>faypagament.app / dashboard</span></div>
          <div className="mockup__stats">
            <div className="mockup__stat"><small>Carteira total</small><strong>R$ 84.250</strong><em>+12,4%</em></div>
            <div className="mockup__stat"><small>A receber</small><strong>R$ 23.180</strong><em>este mês</em></div>
            <div className="mockup__stat"><small>Recebido</small><strong>R$ 61.070</strong><em>72% da carteira</em></div>
          </div>
          <div className="mockup__chart">
            <span style={{ height: '38%' }} /><span style={{ height: '56%' }} /><span style={{ height: '44%' }} />
            <span style={{ height: '72%' }} /><span style={{ height: '61%' }} /><span style={{ height: '88%' }} />
            <span style={{ height: '70%' }} /><span style={{ height: '95%' }} />
          </div>
          <div className="mockup__rows">
            <div className="mockup__row"><span className="mockup__avatar">MC</span> Maria C. <b>R$ 350,00</b></div>
            <div className="mockup__row"><span className="mockup__avatar">JS</span> João S. <b>R$ 820,00</b></div>
            <div className="mockup__row"><span className="mockup__avatar">AP</span> Ana P. <b>R$ 1.150,00</b></div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Números                                                                    */
/* -------------------------------------------------------------------------- */

function Numbers(): ReactNode {
  return (
    <section className="section section--soft">
      <div className="container numbers">
        <div className="number"><strong>-70%</strong><span>de tempo gasto com cobranças manuais</span></div>
        <div className="number"><strong>+35%</strong><span>de parcelas pagas em dia</span></div>
        <div className="number"><strong>24/7</strong><span>lembretes automáticos no WhatsApp</span></div>
        <div className="number"><strong>100%</strong><span>dos seus dados sob seu controle</span></div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  O serviço                                                                 */
/* -------------------------------------------------------------------------- */

function Servico(): ReactNode {
  return (
    <section className="section" id="servico">
      <div className="container">
        <div className="section-head">
          <span className="badge"><Sparkles size={14} /> Feito para quem empresta</span>
          <h2>Todo o ciclo da sua operação, em um único sistema</h2>
          <p>
            A FayPagament foi criada para gestores de empréstimos e microcrédito que precisam
            de controle, agilidade e cobrança eficiente — sem planilhas espalhadas e sem esquecer ninguém.
          </p>
        </div>
        <div className="grid-3">
          <div className="card">
            <span className="card__icon"><Users size={20} /></span>
            <h3>Cadastre sua carteira</h3>
            <p>Clientes, contratos e parcelas organizados com histórico completo e busca rápida.</p>
          </div>
          <div className="card">
            <span className="card__icon"><MessageCircle size={20} /></span>
            <h3>Cobre no WhatsApp</h3>
            <p>Mensagens automáticas de aviso, vencimento e atraso, no horário que você definir.</p>
          </div>
          <div className="card">
            <span className="card__icon"><BarChart3 size={20} /></span>
            <h3>Veja o resultado</h3>
            <p>Financeiro, recebimentos e relatórios claros para decidir com segurança.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Recursos                                                                  */
/* -------------------------------------------------------------------------- */

function Recursos(): ReactNode {
  const itens = [
    { icon: LayoutDashboard, titulo: 'Dashboard completo', desc: 'Visão geral da carteira, saldo, parcelas e tendências em tempo real.' },
    { icon: ClipboardList, titulo: 'Parcelas sob controle', desc: 'Status de cada parcela, vencimentos e inadimplência em um clique.' },
    { icon: BellRing, titulo: 'Lembretes automáticos', desc: 'Avisos antecipados, no dia do vencimento e em atraso — sem esforço.' },
    { icon: PieChart, titulo: 'Relatórios e financeiro', desc: 'Receitas, despesas e resultado mensal para acompanhar o negócio.' },
    { icon: ShieldCheck, titulo: 'Acesso seguro', desc: 'Autenticação por usuário, perfis e dados protegidos no Supabase.' },
    { icon: Smartphone, titulo: 'Feito para o dia a dia', desc: 'Interface limpa e responsiva: funciona no computador e no celular.' },
  ]

  return (
    <section className="section section--soft" id="recursos">
      <div className="container">
        <div className="section-head">
          <span className="badge"><Zap size={14} /> Recursos</span>
          <h2>Tudo que você precisa para receber mais rápido</h2>
          <p>Ferramentas pensadas para reduzir trabalho manual e aumentar a organização da sua operação.</p>
        </div>
        <div className="grid-3">
          {itens.map((item) => (
            <div className="card" key={item.titulo}>
              <span className="card__icon"><item.icon size={20} /></span>
              <h3>{item.titulo}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Como funciona                                                             */
/* -------------------------------------------------------------------------- */

function ComoFunciona(): ReactNode {
  const passos = [
    { titulo: 'Crie sua conta', desc: 'Cadastre-se em minutos e acesse o gestor.' },
    { titulo: 'Cadastre clientes', desc: 'Adicione clientes, contratos e parcelas.' },
    { titulo: 'Conecte o WhatsApp', desc: 'Leia o QR Code e ative os lembretes automáticos.' },
    { titulo: 'Acompanhe e receba', desc: 'Veja os pagamentos entrarem e o relatório evoluir.' },
  ]

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="badge"><Clock3 size={14} /> Simples assim</span>
          <h2>Comece em quatro passos</h2>
        </div>
        <div className="steps">
          {passos.map((passo) => (
            <div className="step" key={passo.titulo}>
              <h3>{passo.titulo}</h3>
              <p>{passo.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Planos                                                                    */
/* -------------------------------------------------------------------------- */

function Planos(): ReactNode {
  return (
    <section className="section section--soft" id="planos">
      <div className="container">
        <div className="section-head">
          <span className="badge"><ReceiptText size={14} /> Planos e valores</span>
          <h2>Escolha o plano que acompanha o seu crescimento</h2>
          <p>Comece pelo mensal, sem fidelidade. Migre para um plano maior quando quiser e economize.</p>
        </div>
        <div className="planos">
          {PLANOS.map((plano) => (
            <article
              className={`plano${plano.destaque ? ' plano--destaque' : ''}`}
              key={plano.id}
            >
              {plano.destaque && <span className="plano__flag">MELHOR ECONOMIA</span>}
              <h3 className="plano__nome">{plano.nome}</h3>
              <div className="plano__preco">
                <strong>R$ {plano.preco.toLocaleString('pt-BR')}</strong>
                <span>{plano.periodo}</span>
              </div>
              <span className="plano__detalhe">{plano.detalhe}</span>
              {plano.economia && <span className="plano__economia">{plano.economia}</span>}
              <ul>
                {plano.beneficios.map((beneficio) => (
                  <li key={beneficio}><Check size={15} strokeWidth={3} /> {beneficio}</li>
                ))}
              </ul>
              <a
                className="btn btn--primary"
                href={LINKS.cadastro}
                target="_blank"
                rel="noreferrer"
              >
                Assinar {plano.nome} <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, marginTop: 24 }}>
          Valores em reais. Para contratar, clique no plano desejado — você será levado ao cadastro no gestor FayPagament.
        </p>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Meu Plano (link direto para o gestor)                                     */
/* -------------------------------------------------------------------------- */

function MeuPlano(): ReactNode {
  return (
    <section className="section">
      <div className="container">
        <div className="meu-plano">
          <div>
            <span className="badge"><LockKeyhole size={14} /> Área do assinante</span>
            <h2>Já é cliente? Acesse seu Meu Plano</h2>
            <p>
              Entre no gestor para acompanhar sua assinatura, gerenciar usuários, configurar os
              lembretes automáticos e consultar toda a sua carteira em um só lugar.
            </p>
          </div>
          <div className="meu-plano__cta">
            <a className="btn btn--gold btn--lg" href={LINKS.meuPlano} target="_blank" rel="noreferrer">
              Ir para o Meu Plano <ArrowRight size={17} />
            </a>
            <span className="meu-plano__hint">Acesso exclusivo para contas cadastradas · {GESTOR_URL}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                       */
/* -------------------------------------------------------------------------- */

function FAQ(): ReactNode {
  const perguntas = [
    {
      p: 'Preciso ter conhecimento técnico para usar?',
      r: 'Não. O gestor foi feito para ser intuitivo: você cadastra clientes e parcelas por formulários simples e acompanha tudo pelo painel.',
    },
    {
      p: 'Posso trocar de plano depois?',
      r: 'Sim. Você pode começar no mensal, sem fidelidade, e migrar para trimestral, semestral ou anual a qualquer momento.',
    },
    {
      p: 'Como funcionam os lembretes automáticos?',
      r: 'Você conecta seu WhatsApp ao gestor lendo um QR Code e define os modelos de mensagem e horários. O sistema envia avisos antecipados, no vencimento e em atraso.',
    },
    {
      p: 'Meus dados ficam seguros?',
      r: 'Sim. O acesso é autenticado e os dados são armazenados em banco gerenciado, com perfis de usuário e controle de permissões.',
    },
  ]

  return (
    <section className="section section--soft" id="faq">
      <div className="container">
        <div className="section-head">
          <span className="badge"><BadgeCheck size={14} /> Perguntas frequentes</span>
          <h2>Ainda tem dúvidas?</h2>
        </div>
        <div className="faq">
          {perguntas.map((item) => (
            <div className="faq-item" key={item.p}>
              <h3>{item.p}</h3>
              <p>{item.r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  CTA final + Footer                                                        */
/* -------------------------------------------------------------------------- */

function CTAFinal(): ReactNode {
  return (
    <section className="section cta-final">
      <div className="container">
        <span className="badge"><TrendingUp size={14} /> Pronto para começar?</span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.6vw,42px)', letterSpacing: '-0.03em', margin: '14px 0' }}>
          Organize sua carteira hoje mesmo
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Crie sua conta, conecte o WhatsApp e comece a receber com mais tranquilidade.
        </p>
        <div className="hero__actions" style={{ justifyContent: 'center' }}>
          <a className="btn btn--primary btn--lg" href={LINKS.cadastro} target="_blank" rel="noreferrer">
            Criar minha conta <ArrowRight size={17} />
          </a>
          {MOSTRAR_CONTATO && (
            <a className="btn btn--ghost btn--lg" href={CONTATO.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> Falar com a gente
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer(): ReactNode {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <a href="#topo">
              <Logo />
            </a>
            <p>Gestão de empréstimos, contratos, parcelas e cobranças com WhatsApp automatizado.</p>
          </div>
          <div className="site-footer__links">
            <a href="#servico">O serviço</a>
            <a href="#recursos">Recursos</a>
            <a href="#planos">Planos</a>
            <a href={LINKS.meuPlano} target="_blank" rel="noreferrer">Meu Plano</a>
          </div>
          <div className="site-footer__links">
            <a href={LINKS.entrar} target="_blank" rel="noreferrer">Entrar</a>
            <a href={LINKS.cadastro} target="_blank" rel="noreferrer">Cadastro</a>
            <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
          </div>
        </div>
        <div className="site-footer__bottom">
          © {new Date().getFullYear()} FayPagament. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}

/* -------------------------------------------------------------------------- */

function App(): ReactNode {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Numbers />
        <Servico />
        <Recursos />
        <ComoFunciona />
        <Planos />
        <MeuPlano />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}

export default App
