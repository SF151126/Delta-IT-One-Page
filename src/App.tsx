import './App.css'


import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Specialists from './components/Specialists'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    return (
    <>
      <Header />
      <Hero />
      <About />
      <Specialists />
      <Contact />
      <Footer />
    </>
  )
}
{/*
  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a href="#inicio" className="logo">
            Delta IT
          </a>

          <nav>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre nós</a>
            <a href="#especialistas">Especialistas</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main>
        HERO 
        <section id="inicio" className="hero">
          <div className="container hero-content">
            <div className="hero-text">
              <p className="eyebrow">DELTA IT</p>

              <h1>Acompanhamos a mudança.</h1>

              <p className="hero-description">
                Somos uma empresa de tecnologia que desenvolve soluções em
                software e oferece serviços de apoio e intermediação para
                empresas e negócios.
              </p>

              <button onClick={scrollToContact}>
                Entre em contato
              </button>
            </div>
          </div>
        </section>

        {/* SOBRE }
        <section id="sobre" className="section">
          <div className="container">
            <p className="eyebrow">SOBRE A DELTA IT</p>

            <h2>Tecnologia para acompanhar novos caminhos.</h2>

            <p>
              A Delta IT atua no desenvolvimento de soluções em tecnologia,
              oferecendo serviços voltados às necessidades de empresas e
              negócios.
            </p>

            <p>
              Nosso objetivo é aproximar tecnologia, pessoas e negócios para
              criar soluções que acompanhem as transformações do mercado.
            </p>
          </div>
        </section>

        {/* ESPECIALISTAS }
        <section id="especialistas" className="section specialists">
          <div className="container">
            <p className="eyebrow">NOSSA EQUIPE</p>

            {/*<h2>Especialistas que fazem a diferença.</h2>}

            <div className="specialists-grid">

              <article className="specialist-card">
                <img
                  src="/images/socio-1.jpg"
                  alt="Sócio 1"
                />

                <h3>Pedro Vitor</h3>

                <p>
                  Representante Comercial.<br/>
                  Consultor de Vendas.<br/>
                  Consultoria em tecnologia da informação.<br/>
                  Consultoria em transformação digital.<br/>
                  Consultoria em sistemas e soluções corporativas.<br/>
                  Consultoria em inovação tecnológica.<br/>
                  Consultoria em automação de processos.<br/>
                  Gestão de projetos de tecnologia.<br/>
                  Análise de negócios e levantamento de requisitos.<br/>
                  Implantação e acompanhamento de soluções tecnológicas.<br/>
                  Treinamento e capacitação em tecnologia.<br/>
                  Intermediação de serviços de tecnologia.<br/>
                  Prospecção comercial de soluções tecnológicas.<br/>
                  Representação comercial de empresas de tecnologia, quando aplicável.<br/>
                  Desenvolvimento de parcerias e negócios no setor de tecnologia.<br/>
                </p>
              </article>

              <article className="specialist-card">
                <img
                  src="/images/socio-2.jpg"
                  alt="Sócio 2"
                />

                <h3>Bruno</h3>

                <p>
                  Consultor Salesforce.<br/>
                  Desenvolvedor Salesforce.<br/>
                  Analista Salesforce.<br/>
                  Desenvolvedor de Sistemas.<br/>
                  Desenvolvedor Full Stack.<br/>
                  Analista de Sistemas.<br/>

                </p>
              </article>

              <article className="specialist-card">
                <img
                  src="/images/socio-3.jpg"
                  alt="Sócio 3"
                />

                <h3>Sarah</h3>


                <p>
                  Desenvolvedora de Sistemas.<br/>
                  Analista de Sistemas.<br/>

                  Competências:<br/>
                  Platform Engineering.<br/>
                  DevOps.<br/>
                  DevEx.<br/>
                </p>
              </article>

            </div>

            <button onClick={scrollToContact}>
              Entre em contato
            </button>
          </div>
        </section>

        {/* CONTATO }
        <section id="contato" className="section contact">
          <div className="container contact-content">
            <div>
              <p className="eyebrow">ENTRE EM CONTATO</p>

              <h2>Vamos conversar?</h2>

              <p>
                Conte-nos um pouco sobre sua necessidade. Estamos prontos
                para conversar sobre como a tecnologia pode ajudar o seu
                negócio.
              </p>
            </div>

            <form>
              <div className="form-group">
                <label htmlFor="nome">Nome</label>

                <input
                  id="nome"
                  type="text"
                  placeholder="Seu nome"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail</label>

                <input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="empresa">Empresa</label>

                <input
                  id="empresa"
                  type="text"
                  placeholder="Nome da empresa"
                />
              </div>

              <div className="form-group">
                <label htmlFor="mensagem">Mensagem</label>

                <textarea
                  id="mensagem"
                  rows={5}
                  placeholder="Como podemos ajudar?"
                />
              </div>

              <button type="submit">
                Enviar mensagem
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 Delta IT. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  )
}*/}

export default App