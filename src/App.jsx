import "./App.css";
import { useEffect, useState } from "react";
import carbucksLogo from "./assets/carbucks-logo.png";
import foodTreasuryLogo from "./assets/food-treasury-logo.png";
import nandiSweetsLogo from "./assets/nandi-sweets-logo.png";
import bakeStudioLogo from "./assets/bake-studio-logo.png";
import smokersHubLogo from "./assets/smokers-hub-logo.png";

function App() {
const [cursorPosition, setCursorPosition] = useState({
  x: 0,
  y: 0,
});

const [cursorHover, setCursorHover] = useState(false);

useEffect(() => {
  const moveCursor = (e) => {
    setCursorPosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  const handleMouseOver = (e) => {
  if (
    e.target.closest(
      `
      a,
      button,
      input,
      textarea,
      select,
      option,
      [role="button"],
      [role="link"],
      [tabindex],
      .nav-links a,
      .skill,
      .project-card,
      .email-link,
      .project-visual,
      .showcase-info > div,
      .project-cta a,
      .business-logo
      `
    )
  ) {
    setCursorHover(true);
  } else {
    setCursorHover(false);
  }
};

  window.addEventListener("mousemove", moveCursor);
  window.addEventListener("mouseover", handleMouseOver);

  return () => {
    window.removeEventListener("mousemove", moveCursor);
    window.removeEventListener("mouseover", handleMouseOver);
  };
}, []);
  
  return (
    <main>
      <div className="intro-animation">
  <div className="intro-small">PORTFOLIO</div>

  <div className="intro-name">
    <span className="intro-madhav">MADHAV</span>
    <span className="intro-sharma">SHARMA</span>
  </div>

  <div className="intro-line"></div>
</div>
      <nav className="navbar">
  <div className="logo">MS.</div>

  <div className="nav-links">
    <a href="#home">HOME</a>
    <a href="#about">ABOUT</a>
    <a href="#skills">SKILLS</a>
    <a href="#projects">PROJECTS</a>
    <a href="#contact">CONTACT</a>
  </div>
</nav>
      <section className="hero" id="home">
        <p className="eyebrow">HELLO, I'M</p>

        <h1>MADHAV<br />SHARMA</h1>

        <p className="tagline">
          I BUILD. I CREATE. I EXPERIMENT.
        </p>
      </section>
      <section className="about" id="about">
  <p className="section-label">01 — ABOUT</p>

  <h2>A LITTLE<br />ABOUT ME.</h2>

  <p className="about-text">
    I'm Madhav — a developer, creator and someone who loves
    turning ideas into things that people can actually see,
    use and experience.
  </p>
</section>
<section className="skills" id="skills">
  <p className="section-label">02 — SKILLS</p>

  <h2>WHAT I<br />WORK WITH.</h2>

  <div className="skills-list">
    <div className="skill">
      <span>01</span>
      <h3>WEB DEVELOPMENT</h3>
      <p>HTML / CSS / JavaScript / React</p>
    </div>

    <div className="skill">
      <span>02</span>
      <h3>CREATIVE DEVELOPMENT</h3>
      <p>Interactive Websites / UI / Animations</p>
    </div>

    <div className="skill">
      <span>03</span>
      <h3>DESIGN</h3>
      <p>Visual Design / Branding / Creative Ideas</p>
    </div>

    <div className="skill">
      <span>04</span>
      <h3>VIDEO & CONTENT</h3>
      <p>Editing / Reels / Short Films / Storytelling</p>
    </div>
  </div>
</section>
<section className="projects" id="projects">
  <p className="section-label">03 — PROJECTS</p>

  <h2>SELECTED<br />WORK.</h2>

  <div className="project-list">

    <a href="#car-bucks" className="project-card">
      <span className="project-number">01</span>

      <div className="project-content">
        <h3>CAR BUCKS</h3>
        <p>Automotive / Business / Branding</p>
      </div>

      <span className="project-arrow">↗</span>
    </a>

    <div className="project-card project-card-disabled">
      <span className="project-number">02</span>

      <div className="project-content">
        <h3>PERSONAL PORTFOLIO</h3>
        <p>Web Development / React / Design</p>
      </div>

      <span className="project-arrow">↗</span>
    </div>

    <div className="project-card project-card-disabled">
      <span className="project-number">03</span>

      <div className="project-content">
        <h3>CREATIVE EXPERIMENTS</h3>
        <p>Creative Development / Video / Design</p>
      </div>

      <span className="project-arrow">↗</span>
    </div>

  </div>
</section>
<section className="project-showcase" id="car-bucks">
  <p className="section-label">PROJECT 01 — CAR BUCKS</p>

  <h2>
    CAR
    <br />
    BUCKS.
  </h2>

  <div className="project-visual">
    <img
      src={carbucksLogo}
      alt="Car Bucks Logo"
      className="carbucks-logo"
    />

    <div className="visual-subtext">
      AUTOMOTIVE • ACCESSORIES • MODIFICATION
    </div>
  </div>

  <p className="showcase-description">
    A real-world brand project where I helped shape Car Bucks
    from an idea into a recognisable automotive identity.
  </p>

  <div className="showcase-intro">
    <span>THE PROJECT</span>

    <h3>BUILDING THE BRAND</h3>

    <p>
      Car Bucks started as an automotive business idea. I worked on
      turning that idea into a recognisable brand — from creating its
      logo and visual identity to defining how the business should be
      presented and building its social media presence.
    </p>
  </div>

  <div className="role-heading">
    <span>MY ROLE</span>
    <h3>WHAT I DID</h3>
  </div>

  <div className="showcase-info">
    <div>
      <span>01 — BRAND IDENTITY</span>
      <strong>
        Created the Car Bucks logo and established its visual direction.
      </strong>
    </div>

    <div>
      <span>02 — BUSINESS POSITIONING</span>
      <strong>
        Shaped how the automotive business should be presented to its audience.
      </strong>
    </div>

    <div>
      <span>03 — CREATIVE DIRECTION</span>
      <strong>
        Developed ideas and visual concepts to give the brand a stronger presence.
      </strong>
    </div>

    <div>
      <span>04 — SOCIAL MEDIA</span>
      <strong>
        Built the Instagram presence from scratch — including username,
        bio, identity and content direction.
      </strong>
    </div>

    <div>
      <span>05 — CONTENT</span>
      <strong>
        Created and curated real-world photography and creative content
        to give the brand an authentic visual presence.
      </strong>
    </div>
  </div>

  <div className="business-context">
    <span>THE BRAND BEHIND THE PROJECT</span>

    <p>
      An automotive business built around accessories, modification,
      enhancement and detailing.
    </p>

    <div className="business-location">
      <span>LOCATION</span>
      <strong>Muzaffarnagar, Uttar Pradesh</strong>
    </div>
  </div>

  <div className="project-statement">
    <span>THE WAY I WORK</span>

    <h3>
      I DON'T JUST MAKE
      <br />
      THINGS LOOK GOOD.
    </h3>

    <p>
      I THINK ABOUT HOW A BUSINESS SHOULD BE SEEN,
      UNDERSTOOD AND REMEMBERED.
    </p>

    <div className="working-philosophy">
      <span>THINK.</span>
      <span>CREATE.</span>
      <span>BUILD.</span>
    </div>
  </div>
<div className="business-network">
  <span className="network-label">MORE THAN ONE BUSINESS.</span>

  <p>
    Along the way, I've worked with and contributed to
    different businesses, brands and ideas.
  </p>

  <div className="business-logos">

    <div className="business-logo" title="Food Treasury">
      <img
        src={foodTreasuryLogo}
        alt="Food Treasury"
      />
    </div>

    <div className="business-logo" title="Nandi Sweets">
      <img
        src={nandiSweetsLogo}
        alt="Nandi Sweets"
      />
    </div>

    <div className="business-logo" title="Bake Studio">
      <img
        src={bakeStudioLogo}
        alt="Bake Studio"
      />
    </div>

    <div className="business-logo" title="Smokers Hub">
      <img
        src={smokersHubLogo}
        alt="Smokers Hub"
      />
    </div>

    <div className="business-logo om-suits-mark" title="Om Suits">
      <span className="os-mark">OS</span>
    </div>

    <div className="business-logo more-businesses" title="More">
      <span>+</span>
    </div>

  </div>

  <div className="business-network-bottom">
    <h3>THE NEXT ONE COULD BE YOURS.</h3>
  </div>
</div>
  <div className="project-cta">
    <p>LET'S WORK TOGETHER</p>

    <h3>
      HAVE A BUSINESS
      <br />
      THAT NEEDS A
      <br />
      STRONGER PRESENCE?
    </h3>

    <span className="cta-description">
      Have an idea, a business or a brand that needs direction?
      Let's turn it into something people notice.
    </span>

    <a href="#contact">
      LET'S BUILD IT. <span>→</span>
    </a>
  </div>
</section>
<section className="contact" id="contact">
  <p className="section-label">04 — CONTACT</p>

  <h2>LET'S<br />CREATE.</h2>

  <p className="contact-text">
    Have an idea, a project or just want to say hello?
    Let's make something interesting together.
  </p>

  <a
  className="email-link"
  href="mailto:msmadhavsharma2007@gmail.com"
>
  msmadhavsharma2007@gmail.com ↗
</a>
</section>
<div
  className={`custom-cursor ${cursorHover ? "cursor-hover" : ""}`}
  style={{
    left: `${cursorPosition.x}px`,
    top: `${cursorPosition.y}px`,
  }}
></div>

    </main>
  );
}

export default App;
