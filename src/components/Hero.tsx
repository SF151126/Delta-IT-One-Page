function Hero() {
    const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({
      behavior: 'smooth',
    })
    }
    return(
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
    )
}
export default Hero