import React, { useState } from "react";
import {
  ArrowUpRight, ArrowRight, Check, CheckCircle2, ChevronDown, ChevronUp,
  ShieldCheck, Mail, Target, Palette, BarChart3, Settings2, Menu, X,
  Sparkles, LockKeyhole, Clock3, MessageCircle, Send, Instagram, Linkedin,
  Globe2, Workflow, BadgeCheck,Code2,Smartphone,ShoppingCart,Cloud,Database, Monitor
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    number: "01",
    title: "Website Development",
    desc: "Modern, responsive and high-performance websites designed to strengthen your brand and grow your online presence."
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Mobile App Development",
    desc: "Feature-rich Android, iOS and cross-platform applications built to deliver seamless experiences across devices."
  },
  {
    icon: Code2,
    number: "03",
    title: "Custom Software Development",
    desc: "Tailored software, business automation systems, management portals and custom solutions built around your requirements."
  },
  {
    icon: ShoppingCart,
    number: "04",
    title: "E-commerce Solutions",
    desc: "Powerful online stores and multivendor marketplaces with payment integration, inventory management and scalable architecture."
  },
  {
    icon: Cloud,
    number: "05",
    title: "Cloud & IT Solutions",
    desc: "Cloud deployment, server configuration, hosting, database management, integrations and reliable technical infrastructure."
  },
  {
    icon: Mail,
    number: "06",
    title: "Email Marketing Solutions",
    desc: "Professionally designed email campaigns, responsive templates, campaign management and performance reporting."
  }
];

const steps = [
  [
    "01",
    "Discover",
    "We understand your business, requirements, challenges and objectives to identify the right technology solution."
  ],
  [
    "02",
    "Plan & Design",
    "We create a clear project roadmap, define the technical approach and design an experience aligned with your vision."
  ],
  [
    "03",
    "Develop & Deliver",
    "Our development process focuses on functionality, quality, performance, security and thorough testing."
  ],
  [
    "04",
    "Support & Grow",
    "We provide ongoing assistance, maintenance and improvements to help your digital solution evolve with your business."
  ]
];

const faqs = [
  [
    "What services does Krishna Technologies provide?",
    "We offer website development, mobile app development, custom software development, e-commerce solutions, cloud and IT services, and managed email marketing solutions."
  ],
  [
    "Can you develop a website for my business?",
    "Yes. We develop responsive business websites, corporate websites, landing pages, e-commerce websites and custom web applications based on your requirements."
  ],
  [
    "Do you develop Android and iOS applications?",
    "Yes. We develop mobile applications, including cross-platform solutions, designed around your business requirements and target audience."
  ],
  [
    "Can you build custom business management software?",
    "Yes. We can develop tailored business applications, administrative dashboards, management portals, automation systems and other custom software."
  ],
  [
    "Do you provide e-commerce and marketplace development?",
    "Yes. We build online stores and multivendor marketplace solutions with features such as product management, seller dashboards, order processing and payment gateway integration."
  ],
  [
    "Do you provide hosting and technical support?",
    "Yes. Depending on the project scope, we can assist with deployment, cloud infrastructure, hosting, server configuration, maintenance and technical support."
  ],
  [
    "Can you also manage email marketing campaigns?",
    "Yes. We provide email campaign planning, responsive email template design, campaign management and reporting. We work with permission-based audiences."
  ],
  [
    "How can I get a project quotation?",
    "Share your project requirements, business details, expected timeline and budget through our contact form. Our team will review your requirements and discuss a suitable proposal."
  ]
];

function Logo() {
  return <a className="brand" href="#home" aria-label="Krishna Technologies home">
    <span className="brand-mark"><span>K</span><i /></span>
    <span className="brand-copy"><b>KRISHNA</b><small>TECHNOLOGIES</small></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", organisation: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("Website enquiry — Krishna Technologies");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.organisation}\n\nCampaign details:\n${form.message}`
    );
    // Replace this address with your official business inbox before publishing.
    window.location.href = `mailto:admin@krishnaatechnologies.cloud?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="announcement"><span className="announcement-dot" /> Thoughtful campaigns. Clear communication. Responsible delivery.</div>
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#process" onClick={closeMenu}>Our process</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">
  <span className="eyebrow-line" />
  KRISHNA TECHNOLOGIES
  <span className="eyebrow-pill">YOUR DIGITAL GROWTH PARTNER</span>
</div>

<h1>
  Technology that<br />
  <span>moves you forward.</span>
</h1>

<p className="hero-lead">
  We build powerful websites, innovative mobile applications,
  intelligent software solutions and digital experiences that
  help businesses innovate, grow and succeed in a connected world.
</p>

<div className="hero-actions">
  <a className="btn btn-primary" href="#contact">
    Start your project <ArrowUpRight size={18} />
  </a>
  <a className="text-link" href="#services">
    Explore our services <ArrowRight size={17} />
  </a>
</div>
            <div className="hero-assurance">
              <div className="assurance-icon"><ShieldCheck size={18}/></div>
              <div><b>Permission-first approach</b><span>We prioritise consent, transparency and recipient choice.</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Illustration of a professionally designed email campaign">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="float-chip chip-top"><span className="chip-dot green" /> Quality checked</div>
            <div className="mail-window">
              <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>PROJECT PREVIEW</span><span className="window-lock"><LockKeyhole size={12}/> SECURE</span></div>
              <div className="mail-toolbar"><span className="avatar">K</span><div><b>Krishna Technologies</b><small>campaign@yourdomain.com</small></div><span className="mail-date">Today</span></div>
              <div className="mail-content">
                <div className="mail-banner"><span className="mail-kicker">YOUR DIGITAL PARTNER</span><strong>Ideas become<br/>powerful digital experiences.</strong><div className="banner-orb" /></div>
                <div className="mail-lines"><i/><i/><i/></div>
                <div className="mail-button">Explore our solutions <ArrowUpRight size={13}/></div>
                <div className="mail-footer">Building technology for a better tomorrow.<br/><u>Unsubscribe</u> · Privacy</div>
              </div>
            </div>
            <div className="float-chip chip-bottom"><span className="chip-icon"><Check size={13}/></span> Built with care</div>
            <div className="visual-caption"><span className="caption-star">✳</span><span>Clarity in every detail</span></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>STRATEGY</span><i/><span>DESIGN</span><i/><span>CAMPAIGN MANAGEMENT</span><i/><span>INSIGHTS</span></div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <div className="trust-intro"><span className="mini-label">THE WAY WE WORK</span><b>Built on the things<br/>that matter.</b></div>
          <div className="trust-item"><ShieldCheck/><div><b>Responsible by design</b><span>Consent-led communication</span></div></div>
          <div className="trust-item"><BadgeCheck/><div><b>Clear scope & process</b><span>No confusing promises</span></div></div>
          <div className="trust-item"><MessageCircle/><div><b>Human support</b><span>Direct, helpful communication</span></div></div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
        <div className="section-heading">
  <div>
    <span className="section-kicker">OUR TECHNOLOGY EXPERTISE</span>
    <h2>
      Everything you need<br />
      <em>to build and grow digitally.</em>
    </h2>
  </div>

  <p>
    From your first business website to advanced mobile applications
    and enterprise software, we deliver technology solutions that
    simplify operations, strengthen your brand and create opportunities.
  </p>
</div>
          <div className="service-grid">
            {services.map(({icon: Icon, number, title, desc}) => <article className="service-card" key={number}>
              <div className="service-top"><span>{number} / SERVICE</span><span className="service-icon"><Icon size={21}/></span></div>
              <h3>{title}</h3><p>{desc}</p><a href="#contact" aria-label={`Enquire about ${title}`}>Discuss this service <ArrowUpRight size={16}/></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="dark-section" id="about">
        <div className="container about-grid">
          <div className="about-art">
            <div className="about-ring ring-a"/><div className="about-ring ring-b"/>
            <div className="about-emblem"><span>कृ</span><i>✳</i></div>
            <div className="about-note"><Sparkles size={15}/> Technology with a human touch</div>
          </div>
          <div className="about-copy">
            <span className="section-kicker light">A LITTLE ABOUT US</span>
            <h2>Technology should make<br/><em>communication more human.</em></h2>
            <p>
  Krishna Technologies is a technology and IT solutions company
  committed to helping businesses turn ideas into impactful digital
  products. We bring together creativity, engineering and practical
  technology expertise to deliver websites, mobile applications,
  custom software, e-commerce platforms, cloud solutions and
  digital communication services.

  Our focus is simple: understand your challenges, build the right
  solution and create technology that delivers lasting value.
</p>
            <div className="about-points">
  <div>
    <CheckCircle2 />
    <span>
      <b>Innovation-driven solutions</b>
      <small>Modern technologies and thoughtful digital experiences.</small>
    </span>
  </div>

  <div>
    <CheckCircle2 />
    <span>
      <b>Quality-focused development</b>
      <small>Reliable, secure and scalable solutions built with care.</small>
    </span>
  </div>

  <div>
    <CheckCircle2 />
    <span>
      <b>Long-term partnership</b>
      <small>Technical assistance and continued support as you grow.</small>
    </span>
  </div>
</div>
            <a className="btn btn-outline" href="#contact">Get to know us <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="container">
          <div className="center-heading"><span className="section-kicker">A CLEAR, SIMPLE WORKFLOW</span><h2>From first conversation<br/><em>to thoughtful follow-through.</em></h2><p>You always know what happens next. We agree on the scope before campaign work begins.</p></div>
          <div className="process-grid">
            {steps.map(([num, title, desc], i) => <div className="process-step" key={num}>
              <div className="process-number">{num}<span>{i === 0 ? <MessageCircle size={17}/> : i === 1 ? <Workflow size={17}/> : i === 2 ? <CheckCircle2 size={17}/> : <BarChart3 size={17}/>}</span></div>
              {i !== 3 && <div className="process-connector"/>}
              <h3>{title}</h3><p>{desc}</p>
            </div>)}
          </div>
        </div>
      </section>

      <section className="commitment-section">
        <div className="container commitment-inner">
  <div className="commitment-icon">
    <ShieldCheck size={27} />
  </div>

  <div>
    <span className="section-kicker light">OUR COMMITMENT</span>
    <h2>
      Your vision deserves<br />
      technology that delivers.
    </h2>
    <p>
      Every business has unique challenges. We focus on understanding
      your goals and delivering practical, reliable and future-ready
      technology solutions that make a measurable difference.
    </p>
  </div>

  <div className="commitment-list">
    <span><Check /> Business-focused solutions</span>
    <span><Check /> Modern and scalable technology</span>
    <span><Check /> Transparent project communication</span>
    <span><Check /> Dedicated technical support</span>
  </div>
</div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div><span className="section-kicker">GOOD TO KNOW</span><h2>Questions, answered<br/><em>with clarity.</em></h2><p>Have a question that is not covered here? Send us a note and we’ll be happy to discuss it.</p><a className="text-link" href="#contact">Ask us directly <ArrowUpRight size={17}/></a></div>
          <div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${openFaq === i ? "active" : ""}`} key={q}>
            <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{q}</span>{openFaq === i ? <ChevronUp/> : <ChevronDown/>}</button>
            {openFaq === i && <p>{a}</p>}
          </div>)}</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="section-kicker light">LET’S START A CONVERSATION</span>
            <h2>Have an idea?<br/>Let's build it.</h2>
            <p>
            Whether you need a website, mobile application, custom software,
            e-commerce platform or digital marketing support, tell us about
           your requirements. Let's discuss how we can bring your ideas to life.
          </p>
            <div className="contact-detail"><span><Mail size={17}/></span><div><small>EMAIL US</small><b>admin@krishnaatechnologies.cloud</b></div></div>
            <div className="contact-detail"><span><Globe2 size={17}/></span><div><small>WEBSITE</small><b>https://krishnaatechnologies.cloud/</b></div></div>
            <p className="contact-small">Replace the contact details above with your verified business contact information before publishing.</p>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-heading"><span>YOUR PROJECT ENQUIRY</span><span className="form-secure"><LockKeyhole size={13}/> PRIVATE & DIRECT</span></div>
            <label>Your name<input name="name" value={form.name} onChange={update} placeholder="How should we address you?" required /></label>
            <label>Work email<input type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" required /></label>
            <label>Organisation <span className="optional">(optional)</span><input name="organisation" value={form.organisation} onChange={update} placeholder="Your company or institution" /></label>
             <label>
           Tell us about your project
          <textarea
           name="message"
           value={form.message}
           onChange={update}
           placeholder="Describe your project, required services, goals, budget and timeline..."
          rows="4"
          required
           />
          </label>
            <button className="btn btn-primary submit-btn" type="submit">Send enquiry <Send size={16}/></button>
            {submitted && <p className="form-note"><CheckCircle2 size={15}/> Your email app should open with the enquiry pre-filled. Please send it to complete your enquiry.</p>}
            <p className="privacy-note">By contacting us, you agree that we may use these details to respond to your enquiry. We do not add enquiry contacts to marketing lists without permission.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand"><Logo/><p>Thoughtful email campaigns.<br/>Professional communication.</p></div>
        <div className="footer-col"><b>EXPLORE</b><a href="#services">Services</a><a href="#process">Our process</a><a href="#about">About us</a><a href="#faq">FAQs</a></div>
        <div className="footer-col"><b>GET IN TOUCH</b><a href="#contact">Contact</a><a href="mailto:hello@krishnaatechnologies.cloud">Email us</a><span>India</span></div>
        <div className="footer-col footer-note"><b>OUR PRINCIPLE</b><p>Good communication respects the person on the other side of the inbox.</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Krishna Technologies. All rights reserved.</span><span>Built with care <span className="footer-heart">✳</span></span></div>
    </footer>
  </div>;
}

export default App;
