function Specialists() { 
      const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({
      behavior: 'smooth',
    })
  }
  
  return (
    <section id="especialistas" className="section specialists">
        <div className="container">
            <p className="eyebrow">NOSSA EQUIPE</p>

            {/*<h2>Especialistas que fazem a diferença.</h2>*/}

            <div className="specialists-grid">

              <article className="specialist-card">
                <img
                  src={`${import.meta.env.BASE_URL}images/socio-1.jpg`}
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
                  src={`${import.meta.env.BASE_URL}images/socio-2.jpg`}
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
                  src={`${import.meta.env.BASE_URL}images/socio-3.jpg`}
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
  )
}

export default Specialists