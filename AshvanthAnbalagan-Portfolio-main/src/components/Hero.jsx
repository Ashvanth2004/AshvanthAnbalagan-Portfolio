import photoSrc from '../profilepic/imageformyprofile-removebg-preview.png'

const Hero = () => (
  <section id="hero" className="hero-section">
    <div className="section-label">01 - Profile</div>
    <div className="hero-inner">
      <div className="hero-content">
        <div className="hero-text">
          <p className="eyebrow">Java Full Stack Developer</p>
          <h1>Ashvanth</h1>
          <p className="hero-tagline">I build dependable Java systems for the web.</p>
          <p className="hero-subtitle">
            {'Full-stack developer crafting clean, scalable solutions with secure REST APIs, responsive interfaces, and database-backed business logic.'.split(' ').map((word, i) => (
              <span key={i} className="word-reveal" style={{ animationDelay: `${i * 0.16}s` }}>{word} </span>
            ))}
          </p>
        </div>

        <div className="hero-info-grid">
          {[
            ['Location', 'Chennai, India', false],
            ['Status', 'Open to work', true],
            ['Experience', '3+ Years', false],
          ].map(([label, value, isStatus]) => (
            <div className="hero-info-item" key={label}>
              <span className="info-label">{label}</span>
              {isStatus
                ? <strong className="status-badge">{value}</strong>
                : <strong>{value}</strong>}
            </div>
          ))}
        </div>

        <div className="hero-actions">
          <a
            href="https://drive.google.com/file/d/1Ydw7FL_4PPEvHnkqvAp26veOzWjZzSKi/view?usp=sharing"
            target="_blank"
            rel="noopener"
            className="resume-btn"
          >
            Download Resume
          </a>
          <div className="hero-social">
            {[
              ['Email', 'mailto:ashvantha76@gmail.com', false],
              ['GitHub', 'https://github.com/Ashvanth2004', true],
              ['LinkedIn', 'https://linkedin.com/in/ashvanth', true],
            ].map(([label, href, external]) => (
              <a key={label} href={href} className="social-link" target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-stats">
          {[
            ['15+', 'Projects'],
            ['30+', 'Certificates'],
            ['3+', 'Years Coding'],
          ].map(([value, label]) => (
            <div className="hero-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-photo-frame">
          <div className="hero-photo">
            <img src={photoSrc} alt="Ashvanth" />
          </div>
          <div className="hero-photo-glow" />
          <div className="hero-photo-badge">Available for hire</div>
        </div>
        <div className="hero-code-block">
          <div className="code-dots"><span /><span /><span /></div>
          {[
            { cls: 'l1', inner: <><span className="keyword">@RestController</span></> },
            { cls: 'l2', inner: <><span className="class-name">public class</span> PortfolioController {'{'}</> },
            { cls: 'l3', inner: <>  <span className="keyword">@GetMapping</span><span className="string">("/api/ashvanth")</span></> },
            { cls: 'l4', inner: <>  <span className="function">public</span> Developer <span className="function">getProfile</span>() {'{'}</> },
            { cls: 'l5', inner: <>    <span className="keyword">return</span> <span className="function">Developer</span>.<span className="function">builder</span>()</> },
            { cls: 'l6', inner: <>      .<span className="function">name</span>(<span className="string">"Ashvanth"</span>)</> },
            { cls: 'l7', inner: <>      .<span className="function">role</span>(<span className="string">"Java Full Stack"</span>)</> },
            { cls: 'l8', inner: <>      .<span className="function">status</span>(<span className="string">"Open to work"</span>)</> },
            { cls: 'l9', inner: <>      .<span className="function">build</span>();</> },
            { cls: 'l10', inner: <>{'}'}</> },
            { cls: 'l11', inner: <>{'}'}</> },
          ].map(({ cls, inner }) => (
            <code key={cls} className={`slide-line ${cls}`}>{inner}</code>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Hero