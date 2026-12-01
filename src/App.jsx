const links = {
  github: 'https://github.com/ShivangAyar',
  linkedin: 'https://www.linkedin.com/in/shivangayar/',
  voice: 'https://github.com/ShivangAyar/oi-voice-chatbot',
  email: 'mailto:ayarshivang27@gmail.com',
}

const signal = [7, 13, 18, 10, 29, 38, 17, 32, 56, 82, 49, 70, 100, 61, 41, 76, 53, 30, 45, 21, 32, 15, 24, 11, 8]

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Shivang Ayar home"><span aria-hidden="true">SA</span> Shivang Ayar</a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-resume" href="/resume.pdf">Résumé <span aria-hidden="true">PDF</span></a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap" id="top" aria-labelledby="intro-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="accent-line" /> Ottawa, Canada</p>
            <h1 id="intro-title">Shivang<br /><em>Ayar.</em></h1>
            <p className="hero-summary">Computer Programming student at Algonquin College. I build mobile and full-stack apps and have led a student development team.</p>
            <div className="actions">
              <a className="button primary" href="#projects">View projects</a>
              <a className="button neutral" href="/resume.pdf">View résumé</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="orbit outer" />
            <div className="orbit middle" />
            <div className="orbit inner" />
            <div className="art-axis horizontal" />
            <div className="art-axis vertical" />
            <div className="wave hero-wave">
              {signal.map((height, index) => <i key={index} style={{ '--height': height + '%' }} />)}
            </div>
            <span className="art-corner top-left" /><span className="art-corner bottom-right" />
          </div>
        </section>

        <section className="work wrap" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Selected work</h2>
            <a className="text-link" href={links.github}>GitHub profile</a>
          </div>

          <article className="case featured">
            <div className="case-copy">
              <p className="eyebrow">24-hour hackathon</p>
              <h3>Voice AI Chatbot</h3>
              <p>Built an emotion-aware voice chatbot prototype. I integrated voice APIs into a Node.js backend to handle asynchronous audio streams, built REST endpoints for audio data, and used React Context to share state across the interface.</p>
              <ul className="tags" aria-label="Technologies"><li>React</li><li>Node.js</li><li>REST APIs</li></ul>
              <a className="button neutral" href={links.voice}>View source code</a>
            </div>
            <div className="case-visual voice-visual" aria-hidden="true">
              <div className="voice-window">
                <div className="window-bar"><span /><span /><span /><i>Voice interface</i></div>
                <div className="wave card-wave">{signal.map((height, index) => <i key={index} style={{ '--height': height + '%' }} />)}</div>
                <div className="pipeline"><span>Voice input</span><span>API</span><span>React UI</span></div>
              </div>
            </div>
          </article>

          <div className="project-grid">
            <article className="case compact">
              <div className="mini-visual data-visual" aria-hidden="true">
                <strong>50,000<span>+</span></strong>
                <div className="schema"><i /><i /><i /><i /><i /><i /></div>
              </div>
              <div className="case-copy">
                <p className="eyebrow">Data &amp; reporting</p>
                <h3>Business Intelligence Dashboard</h3>
                <p>Modeled more than 50,000 MySQL records in a star schema and built a Power BI dashboard with DAX measures for recurring reports.</p>
                <ul className="tags" aria-label="Technologies"><li>Power BI</li><li>MySQL</li><li>DAX</li></ul>
              </div>
            </article>
            <article className="case compact">
              <div className="mini-visual java-visual" aria-hidden="true">
                <div><span>DIMENSION VALIDATION</span><strong>500<span>+</span></strong><span>EDGE-CASE INPUTS</span></div>
                <div className="test-grid">{Array.from({ length: 20 }, (_, index) => <i key={index} />)}</div>
              </div>
              <div className="case-copy">
                <p className="eyebrow">Application testing</p>
                <h3>Battery Quality Control</h3>
                <p>Built a Java application that flags batteries outside dimensional tolerances and wrote JUnit tests covering 500+ edge-case inputs.</p>
                <ul className="tags" aria-label="Technologies"><li>Java</li><li>JUnit</li></ul>
              </div>
            </article>
          </div>
        </section>

        <section className="about wrap" id="about" aria-labelledby="about-title">
          <div>
            <p className="eyebrow"><span className="accent-line" /> About</p>
            <h2 id="about-title">I like building things people can use.</h2>
          </div>
          <div className="about-copy">
            <p>I’m studying Computer Programming at Algonquin College in Ottawa. My work spans mobile development, web APIs, and data reporting. I’m especially interested in making software easier to use, from the first screen to the way it handles errors.</p>
            <dl className="toolkit">
              <div><dt>Mobile</dt><dd>Flutter, Dart</dd></div>
              <div><dt>Web</dt><dd>React, JavaScript, Node.js</dd></div>
              <div><dt>Data &amp; testing</dt><dd>SQL, Power BI, Java, JUnit</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <div className="footer-main">
            <div><p className="eyebrow">Contact</p><h2>Let’s connect.</h2></div>
            <div className="actions">
              <a className="button primary" href={links.email}>Email me</a>
              <a className="button neutral" href={links.linkedin}>LinkedIn</a>
              <a className="button neutral" href={links.github}>GitHub</a>
            </div>
          </div>
          <p className="copyright">© 2026 Shivang Ayar</p>
        </div>
      </footer>
    </>
  )
}

export default App
