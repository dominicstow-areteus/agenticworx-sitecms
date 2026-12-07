"use client";
import { useEffect, useState } from 'react';
import { useTina } from 'tinacms/dist/react';
import type { HomeQuery, HomeQueryVariables, SettingsQuery, SettingsQueryVariables } from '../tina/__generated__/types';
import {ArrowUpRight,ArrowRight,ChevronRight,Zap,Sparkles,ShieldCheck,ChartNoAxesCombined,Database,Bot,Workflow,TrendingUp,Menu,X} from 'lucide-react';

type TinaResult<T,V>={data:T;query:string;variables:V};
const IconMap:Record<string,React.ComponentType<{size?:number;strokeWidth?:number}>>={zap:Zap,sparkles:Sparkles,shield:ShieldCheck,chart:ChartNoAxesCombined,database:Database,bot:Bot,workflow:Workflow,trending:TrendingUp};
function Icon({name}:{name?:string|null}) {const Component=IconMap[name||'']||Sparkles;return <Component size={30} strokeWidth={1.7}/>;}
function Logo({src}:{src?:string|null}) {return <img src={src||'/assets/agenticworx-logo-dark.png'} alt="agenticworx" width="310" height="56"/>;}
export default function HomeClient({home,settings}:{home:TinaResult<HomeQuery,HomeQueryVariables>;settings:TinaResult<SettingsQuery,SettingsQueryVariables>}){
 const {data:homeData}=useTina(home);const {data:siteData}=useTina(settings);
 const h=homeData.home,s=siteData.settings;
 const [menuOpen,setMenuOpen]=useState(false);const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>50);onScroll();window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll);},[]);
 useEffect(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced||!('IntersectionObserver' in window)){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));return;}
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));return()=>observer.disconnect();},[homeData]);
 const email=s.contactEmail||'';const emailReady=Boolean(s.contactEmailVerified && email);
 const mailto=emailReady?`mailto:${email}?subject=${encodeURIComponent('Let’s talk AI')}`:'#contact';
 const pillars=h.pillars||[],services=h.services||[],steps=h.steps||[];
 return <>
 <a className="skip" href="#main">Skip to content</a><div id="top"/>
 <header className={`nav ${scrolled?'scrolled':''}`} id="site-header"><div className="container nav-inner">
  <a className="wordmark" href="#top" aria-label="AgenticWorx home"><Logo src={s.logoOnDark}/></a>
  <button className="menu-toggle" aria-controls="nav-links" aria-expanded={menuOpen} aria-label={menuOpen?'Close menu':'Open menu'} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={28}/>:<Menu size={28}/>}</button>
  <nav className={`nav-links ${menuOpen?'open':''}`} id="nav-links" aria-label="Main navigation">
   {[[s.navServices,'#services'],[s.navApproach,'#approach'],[s.navWhy,'#why'],[s.navContact,'#contact']].map(([title,url],i)=><a key={i} href={url||'#'} onClick={()=>setMenuOpen(false)}>{title}</a>)}
  </nav><a className="btn btn-primary nav-cta" href="#contact">{s.navButton}<ArrowUpRight size={17}/></a>
 </div></header>
 <main id="main">
  <section className="hero" aria-labelledby="hero-heading"><div className="hero-glow"/>
   <svg aria-hidden="true" className="wave" viewBox="0 0 900 540" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="waveColor" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#6a22d8" stopOpacity="0"/><stop offset=".45" stopColor="#ab34f7" stopOpacity=".65"/><stop offset=".82" stopColor="#e6acff" stopOpacity=".95"/><stop offset="1" stopColor="#7b21e2" stopOpacity=".2"/></linearGradient></defs>
{Array.from({length:25},(_,i)=><path key={i} className="wave-line" style={{animationDelay:`-${(i*.11).toFixed(2)}s`}} d={`M -30 ${410+i*8} C 175 ${260+i*8}, 270 ${440-i*4}, 450 ${322-i*3} S 750 ${95+i*7}, 950 ${50+i*8}`} fill="none" stroke="url(#waveColor)" strokeWidth="1.6" strokeDasharray="1 9" strokeLinecap="round"/>)}
</svg>
   {h.heroImage&&<img className="hero-illustration" src={h.heroImage} alt=""/>}
   <div className="container hero-inner"><div className="hero-copy">
    <div className="eyebrow"><span className="eyebrow-line"/>{h.eyebrow}</div>
    <h1 id="hero-heading">{h.heroTitle} <span>{h.heroHighlight}</span></h1>
    <p>{h.heroDescription}</p>
    <div className="hero-actions"><a href={h.primaryButtonLink||'#services'} className="btn btn-primary">{h.primaryButtonText}<ArrowRight size={18}/></a>
    <a href={h.secondaryButtonLink||'#approach'} className="btn btn-outline">{h.secondaryButtonText}<ChevronRight size={18}/></a></div>
   </div></div>
   <div className="container"><div className="pillars">{pillars.map((card,i)=><article className="pillar" key={i}>
    {card?.image?<img src={card.image} alt="" className="pillar-image"/>:<Icon name={card?.icon}/>}<h3>{card?.title}</h3><p>{card?.description}</p>
   </article>)}</div></div>
  </section>
  <div className="purple-divider" aria-hidden="true" style={{height:`${Math.min(200,Math.max(0,s.purpleSpacerPx??50))}px`}}/>
  <section className="section light-section" id="services"><div className="container">
   <div className="section-top reveal"><div><div className="section-label">{h.servicesLabel}</div><h2>{h.servicesTitle} <em>{h.servicesHighlight}</em></h2></div><p>{h.servicesIntro}</p></div>
   <div className="service-grid">{services.map((card,i)=><article className="service-card reveal" key={i}>
    <div className="service-card-top"><span>{String(i+1).padStart(2,'0')}</span><Icon name={card?.icon}/></div>
    {card?.image&&<img className="service-card-image" src={card.image} alt=""/>}
    <h3>{card?.title}</h3><p>{card?.description}</p><a href="#contact" aria-label={`Enquire about ${card?.title}`}>Let’s talk <ArrowUpRight size={18}/></a>
   </article>)}</div></div></section>
  <section className="section approach-section" id="approach"><div className="container"><div className="reveal">
   <div className="section-label">{h.approachLabel}</div><h2>{h.approachTitle}<br/><span>{h.approachHighlight}</span></h2><p className="approach-intro">{h.approachIntro}</p></div>
   <div className="steps">{steps.map((step,i)=><article className="step reveal" key={i}><span className="step-num">{String(i+1).padStart(2,'0')}</span><span className="step-dot"/><h3>{step?.title}</h3><p>{step?.description}</p></article>)}</div>
  </div></section>
  <section className="section why-section" id="why"><div className="container why-grid"><div className="reveal"><div className="section-label">{h.whyLabel}</div>
    <h2>{h.whyTitle}<br/><em>{h.whyHighlight}</em></h2></div><div className="why-copy reveal"><p>{h.whyLead}</p><p>{h.whyDescription}</p>
    <a className="text-link" href="#contact">{h.whyButtonText}<ArrowUpRight size={19}/></a></div></div></section>
  <section className="contact-section" id="contact"><div className="container contact-inner reveal"><span className="section-label">{h.contactLabel}</span>
   <h2>{h.contactTitle}<br/><em>{h.contactHighlight}</em></h2><p>{h.contactDescription}</p>
   {emailReady?<a className="btn btn-contact mail-link" href={mailto}>{h.contactButtonText}<ArrowUpRight size={20}/></a>:<p className="contact-email-note">Contact details are being finalised.</p>}
  </div></section>
 </main>
 <footer><div className="container footer-inner"><a className="wordmark" href="#top" aria-label="AgenticWorx home"><Logo src={s.logoOnLight}/></a>
  <span className="copyright-note">© {new Date().getFullYear()} {s.footerCopyright}</span><a href="#top">Back to top ↑</a>
 </div></footer>
 </>;
}
