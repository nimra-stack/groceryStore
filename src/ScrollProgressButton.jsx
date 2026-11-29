import {useEffect,useState} from 'react';import {lenis} from './lenis';import {useStore,waLink} from './store';
const R=21,C=2*Math.PI*R;
export default function ScrollProgressButton(){const [p,setP]=useState(0),[y,setY]=useState(0);const {cfg}=useStore();
 useEffect(()=>{const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;setY(scrollY);setP(h>0?Math.min(1,scrollY/h):0)};f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f)}},[]);
 const show=y>150;
 return <div className="fixed bottom-20 right-6 z-40 flex flex-col items-center gap-3 md:bottom-8 md:right-8">
  <a href={waLink('Hello '+(cfg.shopName||'HS Cash & Carry'))} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/40 ring-2 ring-white/80 transition-all duration-300 hover:scale-110 active:scale-95">
   <span className="wa-ring"/><span className="wa-ring2"/>
   <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full bg-[#0f3923] px-3 py-1.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 md:group-hover:block">Chat on WhatsApp</span>
   <i className="fa-brands fa-whatsapp wa-vibe relative text-2xl"/>
  </a>
  <button aria-label="Scroll to top" onClick={()=>lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:'smooth'})} className={'group relative flex w-12 items-center justify-center rounded-full bg-[#0f3923]/90 shadow-lg shadow-black/30 backdrop-blur transition-all duration-300 hover:scale-110 active:scale-95 '+(show?'h-12 scale-100 opacity-100':'pointer-events-none h-0 scale-75 overflow-hidden opacity-0')}>
   <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90"><circle cx="24" cy="24" r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5"/><circle cx="24" cy="24" r={R} fill="none" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-p)} style={{transition:'stroke-dashoffset .1s linear'}}/></svg>
   <i className="fa-solid fa-arrow-up relative text-base text-[#eab308] transition-transform group-hover:-translate-y-0.5"/>
  </button>
 </div>}
