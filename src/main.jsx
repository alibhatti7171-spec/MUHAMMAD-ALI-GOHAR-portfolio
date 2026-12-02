import React from 'react';
import { createRoot } from 'react-dom/client';
import { Github, Linkedin, Mail, ArrowUpRight, Code2, Layers3, BrainCircuit, Phone, Menu } from 'lucide-react';
import './style.css';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'C'];
const projects = [
  {n:'01', title:'Clipping Software', desc:'A software project focused on creating and managing video clips through a streamlined workflow.', tags:['JavaScript','Web App']},
  {n:'02', title:'Chatbots', desc:'Conversational chatbot projects designed to make information and support more accessible.', tags:['Python','AI']},
  {n:'03', title:'YouTube Video Downloader', desc:'A downloader project with a simple, user-friendly experience.', tags:['Web Development','JavaScript']},
  {n:'04', title:'Human Face Recognition System', desc:'A computer-vision project exploring face detection and recognition.', tags:['Python','Computer Vision']}
];
function App(){
 return <div className="site">
  <header className="nav wrap"><a className="brand" href="#home">MAG<span>.</span></a><nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a></nav><a className="navcta" href="#contact">Let's talk <ArrowUpRight size={16}/></a></header>
  <main>
   <section className="hero wrap" id="home">
    <div className="copy"><div className="eyebrow"><i/> AVAILABLE FOR OPPORTUNITIES</div><p className="hello">Hi, I'm</p><h1>Muhammad Ali<br/><em>Gohar.</em></h1><h2>Full Stack <b>MERN</b> Developer</h2><p className="intro">I build modern web experiences and practical software solutions — from interactive applications to AI-powered projects.</p><div className="actions"><a className="primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="secondary" href="#contact">Get in touch</a></div><div className="socials"><a href="https://github.com/alibhatti7171-spec" aria-label="GitHub"><Github/></a><a href="https://linkedin.com/" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:alibhatti7171@gmail.com" aria-label="Email"><Mail/></a><a href="tel:+923136167586" aria-label="Phone"><Phone/></a><small>CONNECT WITH ME</small></div></div>
    <div className="portrait"><div className="ring r1"/><div className="ring r2"/><div className="photo"><img src="/profile.jpg" alt="Muhammad Ali Gohar"/><span>MUHAMMAD ALI GOHAR · DEVELOPER</span></div><div className="float"><Code2 size={17}/> Clean code. Real impact.</div></div>
    <a className="scroll" href="#about">SCROLL TO EXPLORE ↓</a>
   </section>
   <section className="section wrap" id="about"><div className="label">01 / ABOUT ME</div><div className="about"><h3>Curious mind.<br/><em>Builder's mindset.</em></h3><div><p className="large">I'm a Full Stack MERN Developer passionate about turning ideas into useful digital products.</p><p>I enjoy exploring software development, from building web applications to experimenting with chatbots, automation, and computer vision. I believe in learning by building and improving with every project.</p></div></div></section>
   <section className="section wrap" id="skills"><div className="label">02 / TECH STACK</div><div className="sectionhead"><h3>Tools I work <em>with.</em></h3><p>A growing toolkit for solving problems and creating on the web.</p></div><div className="skills">{skills.map((s,i)=><div className="skill" key={s}><small>0{i+1}</small><b>{s}</b><ArrowUpRight size={17}/></div>)}</div></section>
   <section className="section wrap" id="projects"><div className="label">03 / SELECTED PROJECTS</div><div className="sectionhead"><h3>Things I've <em>built.</em></h3><p>A selection of projects across web development, automation, and intelligent systems.</p></div><div className="projects">{projects.map(p=><article className="project" key={p.n}><div className="ptop"><span>{p.n} / PROJECT</span><ArrowUpRight size={20}/></div><div className="picon"><Layers3 size={25}/></div><h4>{p.title}</h4><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>
   <section className="section wrap" id="education"><div className="label">04 / EDUCATION</div><div className="edu"><div className="eduicon"><BrainCircuit/></div><div><small>UNDERGRADUATE DEGREE</small><h3>BS Software Engineering</h3><p>The Islamia University of Bahawalpur</p></div><span className="place">IUB · PAKISTAN</span></div></section>
   <section className="contact wrap" id="contact"><div className="label">05 / CONTACT</div><p className="hello">Have an idea?</p><h2>Let's build something<br/><em>meaningful.</em></h2><p className="intro">I'm interested in opportunities, collaborations, and challenging projects.</p><div className="actions"><a className="primary" href="mailto:alibhatti7171@gmail.com">Email me <Mail size={17}/></a><a className="secondary" href="https://wa.me/923136167586">WhatsApp <Phone size={17}/></a></div><p className="contactline">alibhatti7171@gmail.com <span>·</span> 0313 6167586</p></section>
  </main><footer className="footer wrap"><a className="brand" href="#home">MAG<span>.</span></a><p>Designed & built by Muhammad Ali Gohar</p><a href="#home">BACK TO TOP ↑</a></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
