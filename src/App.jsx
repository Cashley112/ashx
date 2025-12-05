import React from 'react'

const Nav = () => (
  <nav className="nav">
    <div className="logo">AshX</div>
    <ul>
      <li><a href="#services">Services</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
)

export default function App() {
  return (
    <div className="page">
      <Nav />
      <header className="hero">
        <h1>AshX, L.L.C.</h1>
        <p className="tag">Strategic IT contracting & managed services</p>
        <a className="cta" href="#contact">Get a Consultation</a>
      </header>

      <main className="content">
        <section id="services" className="card-grid">
          <article className="card">
            <h3>Software Engineering</h3>
            <p>Reliable & creative engineering solutions</p>
          </article>
          <article className="card">
            <h3>Automation & Innovation</h3>
            <p>Reimagine business processes. Save time & money.</p>
          </article>
          <article className="card">
            <h3>Consulting</h3>
            <p>Professional insights from years of experience</p>
          </article>
        </section>

        <section id="about" className="about">
          <h2>About AshX</h2>
          <p>
            We deliver pragmatic, security-first engineering and reliable
            operational excellence. Small footprint, big impact.
          </p>
        </section>

        <section id="contact" className="contact">
          <h2>Contact</h2>
          <p>Email: connor.ashley@ashx.work</p>
          <p>Phone: (804) 432-1749</p>
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} AshX, L.L.C.</footer>
    </div>
  )
}
