const projects = [
  { number: "01", category: "BRAND EXPERIENCE", title: "작은 순간을 특별하게", description: "일상의 루틴에 새로운 리듬을 더하는 브랜드 경험", color: "peach", year: "2025" },
  { number: "02", category: "DIGITAL PRODUCT", title: "나를 위한 기록의 방식", description: "기록을 습관으로 만드는 감정 기반 다이어리 앱", color: "blue", year: "2024" },
  { number: "03", category: "VISUAL IDENTITY", title: "동네의 새로운 표정", description: "지역의 이야기를 오늘의 언어로 풀어낸 아이덴티티", color: "green", year: "2024" },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Joohee home">JOOHEE<span>®</span></a>
        <nav aria-label="주요 메뉴">
          <a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#contact">CONTACT <span className="arrow">↗</span></a>
        </nav>
        <span className="availability"><i /> AVAILABLE FOR WORK</span>
      </header>

      <section className="hero" id="home">
        <div className="hero-kicker"><span>PORTFOLIO 2024 — 2025</span><span>SEOUL, KR · 37°33&apos; N</span></div>
        <h1>좋은 경험은<br /><em>좋은 질문</em>에서 시작돼요<span className="period">.</span></h1>
        <div className="hero-bottom">
          <p>안녕하세요, 김주희입니다.<br />사람과 브랜드 사이에 의미 있는 연결을 만드는<br className="desktop-break" /> 디자이너예요.</p>
          <a className="round-link" href="#work" aria-label="프로젝트 보기">↓</a>
          <span className="hero-note">CURIOUS BY NATURE<br />DESIGNER BY CHOICE</span>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="sun" /><span className="art-label">IDEAS IN<br />MOTION</span><span className="art-star">✳</span></div>
        <span className="vertical-note">SELECTED WORKS · 2024—25</span>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>만든 것들<span>.</span></h2></div><p>관찰하고, 질문하고,<br />더 나은 경험을 만듭니다.</p></div>
        <div className="project-list">
          {projects.map((project) => <a className="project" href="#contact" key={project.number}>
            <div className={`project-art ${project.color}`}><span className="project-index">{project.number} / CASE STUDY</span><div className="project-shape"><span>{project.number}</span></div><span className="project-open">↗</span></div>
            <div className="project-meta"><div><span className="eyebrow">{project.category} · {project.year}</span><h3>{project.title}</h3><p>{project.description}</p></div><span className="project-arrow">↗</span></div>
          </a>)}
        </div>
      </section>

      <section className="about section-wrap" id="about">
        <span className="eyebrow">02 / A LITTLE ABOUT ME</span><div className="about-content"><h2>복잡한 문제를<br /><em>다정하게</em> 풀어요.</h2><div><p>사람들의 작은 불편을 발견하고, 오래 기억되는 경험으로 바꾸는 일을 좋아합니다. 전략과 감각 사이에서 균형을 찾으며 더 나은 일상을 만드는 디자인을 고민해요.</p><a className="text-link" href="mailto:hello@joohee.design">조금 더 이야기 나눠요 <span>↗</span></a></div></div>
        <div className="skills"><span>WHAT I DO</span><p>Branding <b>·</b> Digital Product <b>·</b> UX/UI <b>·</b> Art Direction <b>·</b> Interaction</p></div>
      </section>

      <footer id="contact"><span className="eyebrow">03 / HAVE A GOOD ONE IN MIND?</span><h2>같이 만들어볼까요<span>?</span></h2><a className="contact-link" href="mailto:hello@joohee.design">hello@joohee.design <span>↗</span></a><div className="footer-bottom"><a className="wordmark" href="#home">JOOHEE<span>®</span></a><span>© 2025 JOOHEE KIM</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
