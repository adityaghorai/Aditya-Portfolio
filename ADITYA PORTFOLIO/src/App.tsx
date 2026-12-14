import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from '@react-three/drei'
import type { Mesh } from 'three'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X, Code2, Layers3, Rocket, Mail } from 'lucide-react'

function Orb() {
  const mesh = useRef<Mesh>(null!)
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.13
      mesh.current.rotation.y += delta * 0.2
      mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12
    }
  })
  return (
    <Float speed={1.3} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, 18]} />
        <MeshDistortMaterial color="#7865ff" roughness={0.16} metalness={0.7} distort={0.32} speed={1.8} />
      </mesh>
    </Float>
  )
}

function ThreeScene() {
  return (
    <div className="scene" aria-label="Animated 3D violet orb">
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.7]}>
        <ambientLight intensity={1.3} />
        <pointLight position={[3, 3, 4]} intensity={35} color="#9b8cff" />
        <pointLight position={[-3, -2, 2]} intensity={18} color="#38d9ff" />
        <Suspense fallback={null}>
          <Orb />
          <Sparkles count={80} scale={5} size={2.2} speed={0.35} color="#bcb5ff" />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} />
      </Canvas>
      <div className="scene-ring ring-one" />
      <div className="scene-ring ring-two" />
      <div className="scene-label"><span className="live-dot" /> DIGITAL CRAFT / 01</div>
    </div>
  )
}

const projects = [
  {
    number: '01',
    name: 'Motorsprice.com',
    type: 'AUTOMOTIVE / WEB PLATFORM',
    description: 'A web project focused on the automotive space. Add your strongest features, audience, and outcomes here.',
    tags: ['Web Development', 'Product Thinking'],
    url: 'https://motorsprice.com/',
    icon: <Rocket size={21} />,
  },
  {
    number: '02',
    name: 'Project Two',
    type: 'YOUR NEXT BUILD',
    description: 'Replace this card with another real project. Explain the problem, your solution, and what you built.',
    tags: ['React', 'UI / UX'],
    url: '',
    icon: <Layers3 size={21} />,
  },
  {
    number: '03',
    name: 'Project Three',
    type: 'EXPERIMENT / OPEN SOURCE',
    description: 'Showcase a useful experiment, open-source contribution, or personal tool once it is ready to share.',
    tags: ['JavaScript', 'Experiment'],
    url: '',
    icon: <Code2 size={21} />,
  },
]

const skills = ['JavaScript', 'React', 'HTML & CSS', 'TypeScript', 'Node.js', 'Git & GitHub', 'Responsive UI', 'Product Building']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Aditya Ghorai home">
          <span className="brand-mark">AG</span><span>aditya<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> SOFTWARE DEVELOPER · FOUNDER</div>
          <h1>Building digital<br />things with <span className="gradient-text">purpose.</span></h1>
          <p className="hero-intro">I'm Aditya Ghorai — a software developer and founder of <a href="https://motorsprice.com/" target="_blank" rel="noreferrer">Motorsprice.com</a>. I turn ideas into useful, thoughtful digital experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-meta"><span>INDEPENDENT BUILDER</span><span className="meta-line" /><span>OPEN TO GOOD IDEAS</span></div>
        </div>
        <div className="hero-visual portrait-visual"><ThreeScene /><div className="portrait-frame"><div className="portrait-glow" /><img className="portrait-image" src="/aditya-portrait.png" alt="Portrait of Aditya Ghorai" /><div className="portrait-outline" /></div><div className="floating-chip chip-top"><span className="chip-icon">✳</span> Creative code</div><div className="floating-chip chip-bottom"><span className="chip-dot" /> Building what’s next</div><div className="portrait-caption">ADITYA GHORAI <span>·</span> DEVELOPER</div></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17} /></a>
      </section>

      <section className="about section-shell section-block" id="about">
        <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
        <div className="about-grid">
          <h2>Curious by nature.<br /><span className="muted-heading">Builder by choice.</span></h2>
          <div className="about-copy">
            <p>I enjoy turning complex ideas into clear, accessible digital products. My focus is on learning, building, and improving one thoughtful detail at a time.</p>
            <p>As the founder of Motorsprice.com, I'm exploring the intersection of software, useful information, and real-world problems.</p>
            <a className="text-link" href="https://motorsprice.com/" target="_blank" rel="noreferrer">Visit Motorsprice.com <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="work section-shell section-block" id="work">
        <div className="section-heading">
          <div><div className="section-kicker">02 / SELECTED WORK</div><h2>Things I've <span className="gradient-text">built.</span></h2></div>
          <span className="heading-note">A few places where ideas<br />become something real.</span>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top"><span>{project.number} / FEATURED PROJECT</span><span className="project-icon">{project.icon}</span></div>
              <div className="project-art"><div className="art-grid" /><div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" /><span className="art-word">{project.number === '01' ? 'M' : project.number === '02' ? 'P' : '✳'}</span><span className="art-caption">IDEA → BUILD → IMPROVE</span></div>
              <div className="project-content"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                {project.url ? <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View project <ArrowUpRight size={16} /></a> : <span className="project-link placeholder-link">Add project link <ArrowUpRight size={16} /></span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills section-shell section-block" id="skills">
        <div className="section-kicker">03 / MY TOOLKIT</div>
        <div className="skills-layout"><h2>Tools are just tools.<br /><span className="muted-heading">Curiosity is the edge.</span></h2><div className="skills-area"><p>Update this list to reflect the technologies you actually use and feel comfortable discussing.</p><div className="skill-list">{skills.map((skill, index) => <span className="skill-pill" key={skill}><span>{String(index + 1).padStart(2, '0')}</span>{skill}</span>)}</div></div></div>
      </section>

      <section className="contact section-shell section-block" id="contact">
        <div className="contact-card"><div className="contact-glow" /><div className="section-kicker">04 / HAVE A PROJECT IN MIND?</div><h2>Let's make something<br /><span className="gradient-text">meaningful.</span></h2><p>Have an idea, a collaboration, or just want to connect? I'd be happy to hear from you.</p><a className="button button-primary" href="mailto:your-email@example.com">Say hello <Mail size={17} /></a><span className="email-note">Replace the placeholder email in src/App.tsx</span></div>
      </section>

      <footer className="footer section-shell"><a className="brand" href="#home"><span className="brand-mark">AG</span><span>aditya<span className="brand-dot">.</span></span></a><span className="footer-note">Designed with curiosity. Built with code.</span><div className="socials"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:your-email@example.com" aria-label="Email"><Mail size={18} /></a></div><span className="copyright">© {new Date().getFullYear()} Aditya Ghorai</span></footer>
    </main>
  )
}

export default App
