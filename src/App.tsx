import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, Plus, Minus, Cpu, Workflow, Globe2, MessageCircle, AudioLines, Sparkles, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Cursor, Magnetic, Spotlight } from './components/Interactions';
import { whatsapp } from './contact';
import Briefing from './components/Briefing';
import { NeuralFallback } from './components/NeuralFallback';
const Scene=lazy(()=>import('./components/Scene'));
gsap.registerPlugin(ScrollTrigger);
const stages=[
 {n:'01',tag:'CONEXÃO',title:'Dados em rede.',text:'Um pedido chega pelo atendimento. O sistema reúne o histórico do cliente e os dados da compra.'},
 {n:'02',tag:'PROCESSAMENTO',title:'A IA organiza.',text:'A inteligência artificial identifica o assunto, resume a conversa e sugere uma resposta.'},
 {n:'03',tag:'DECISÃO',title:'Sua equipe decide.',text:'Com o contexto em mãos, a pessoa que atende pode revisar a sugestão e resolver o pedido.'}
];
function Brand(){return <a className="brand" href="#inicio" aria-label="Safe Technology, início"><span className="brand-symbol">s</span><span>safe<span className="registered">®</span><small>TECHNOLOGY</small></span></a>}
function ChatMock(){return <div className="chat-mock"><div className="chat-head"><span className="chat-logo"><MessageCircle size={20}/></span><div>ChatSafe <small><i/> Atendimento com IA</small></div><span className="chat-more">•••</span></div><div className="chat-body"><span className="chat-date">HOJE</span><div className="bubble incoming">Olá! Que bom ter você aqui. 👋<br/>Como posso facilitar seu dia?</div><div className="bubble outgoing">Quero encontrar a melhor solução para minha empresa.</div><div className="bubble incoming">Qual tarefa toma mais tempo da sua equipe hoje?</div><div className="typing"><i/><i/><i/></div></div><div className="chat-input"><span>Digite uma mensagem</span><AudioLines size={20}/></div><div className="demo-label">CONVERSA ILUSTRATIVA</div></div>}
export default function App(){
 const root=useRef<HTMLDivElement>(null);const journey=useRef<HTMLElement>(null);const journeyScroll=useRef<HTMLDivElement>(null);const track=useRef<HTMLDivElement>(null);const showcase=useRef<HTMLElement>(null);const progress=useRef(0);const [stage,setStage]=useState(0);const [brief,setBrief]=useState(false);const [menu,setMenu]=useState(false);const [faq,setFaq]=useState<number|null>(0);const [mounted,setMounted]=useState(false);
 const prefersReduced=useReducedMotion();
 const reduced=!mounted || !!prefersReduced;
 useEffect(()=>setMounted(true),[]);
 useEffect(()=>{
   if(!mounted)return;
   const lenis=reduced?null:new Lenis({duration:1.15,smoothWheel:true,anchors:true});
   const tick=(time:number)=>lenis?.raf(time*1000);lenis?.on('scroll',ScrollTrigger.update);if(lenis)gsap.ticker.add(tick);
   const ctx=gsap.context(()=>{
    if(!reduced){
     gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.fromTo(el,{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}}));
     gsap.utils.toArray<HTMLElement>('.word-reveal').forEach(el=>gsap.fromTo(el.children,{opacity:.15,y:12},{opacity:1,y:0,stagger:.09,scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 50%',scrub:1}}));
    }
    const mm=gsap.matchMedia();
    mm.add({mobile:'(max-width: 899px)',desktop:'(min-width: 900px)'},context=>{
     const mobile=!!context.conditions?.mobile;
     if(!reduced) ScrollTrigger.create({
      trigger:mobile?journeyScroll.current:journey.current,
      start:'top top',end:mobile?'bottom bottom':'+=2200',
      pin:!mobile,scrub:true,invalidateOnRefresh:true,
      onUpdate:self=>{
       progress.current=self.progress;
       journey.current?.style.setProperty('--flight-copy',String(Math.min(1,Math.abs(self.progress-.35)*20,Math.abs(self.progress-.72)*20)));
       const hands=gsap.utils.clamp(0,1,(self.progress-.65)/.35);
       journey.current?.style.setProperty('--hands',String(Math.min(1,hands*2.6)));
       journey.current?.style.setProperty('--drift',`${8-16*hands}%`);
       setStage(self.progress<.35?0:self.progress<.72?1:2);
      }
     });
     if(!mobile&&!reduced)gsap.to(track.current,{x:()=>-(track.current!.scrollWidth-window.innerWidth+64),ease:'none',scrollTrigger:{trigger:showcase.current,start:'top top',end:()=>'+='+track.current!.scrollWidth,pin:true,scrub:1,invalidateOnRefresh:true}});
    });
   },root);
   const refresh=setTimeout(()=>ScrollTrigger.refresh(),2000);
   return()=>{clearTimeout(refresh);ctx.revert();lenis?.destroy();gsap.ticker.remove(tick);};
 },[mounted,reduced]);
 useEffect(()=>{if(!menu)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[menu]);
 const questions=[
  ['Como falo com a Safe Technology?','Clique em “WhatsApp” no topo da página ou em “Vamos criar o próximo?” no rodapé. Você pode revisar a mensagem antes de enviar.'],
  ['Quando vale a pena usar o ChatSafe?','Quando sua equipe recebe muitas perguntas parecidas e precisa organizar o atendimento. Comece pelas dúvidas mais frequentes dos clientes.'],
  ['Vocês desenvolvem soluções sob medida?','Sim. Criamos aplicações web e automações de acordo com as etapas do seu trabalho e os sistemas que você já usa.'],
  ['Como são definidos o prazo e o custo?','Avaliamos quais funções são essenciais, que integrações serão necessárias e quem vai usar o sistema. Esses pontos orientam a estimativa do projeto.'],
  ['Como preparo um briefing?','Em “Tecnologia em ação”, clique em “Criar briefing”, descreva o desafio e baixe o arquivo. Você escolhe quando e com quem compartilhar o documento.']
 ];
 return <div ref={root}><Cursor/><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><div className="grain" aria-hidden="true"/>
 <header className="header"><Brand/><nav className={menu?'nav open':'nav'} aria-label="Navegação principal"><a href="#solucoes" onClick={()=>setMenu(false)}>Soluções</a><a href="#chatsafe" onClick={()=>setMenu(false)}>ChatSafe <span className="nav-dot"/></a><a href="#essencia" onClick={()=>setMenu(false)}>Nossa essência</a></nav><Magnetic className="header-cta"><a className="button outline" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></Magnetic><button className="menu-button" aria-expanded={menu} aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main id="conteudo">
 <section className="hero" id="inicio"><div className="hero-grid" aria-hidden="true"/><div className="hero-orbit">{mounted && <Suspense fallback={<NeuralFallback/>}><Scene progress={{current:0}} reduced={reduced}/></Suspense>}</div><div className="hero-content"><div className="eyebrow hero-eyebrow"><span className="status-dot"/> SAFE TECHNOLOGY / BRASIL</div><Magnetic><h1>O futuro é<br/>inteligente.<br/><span>E humano.</span><span className="title-star">✳</span></h1></Magnetic><p>Criamos aplicações web e automações com IA<br className="desktop-br"/> para o atendimento e a operação da sua empresa.</p><div className="hero-actions"><Magnetic><a href="#solucoes" className="button lime">Explore nossas soluções <ArrowUpRight size={19}/></a></Magnetic><a className="text-link" href="https://chatsafe.chat" target="_blank" rel="noreferrer">Conheça o ChatSafe <ArrowUpRight size={16}/></a></div></div><div className="hero-bottom"><a href="#essencia"><ArrowDown size={16}/> ROLE PARA DESCOBRIR</a></div></section>
 <div className="ticker" aria-hidden="true"><div>INTELIGÊNCIA ARTIFICIAL <span>✳</span> CONEXÕES HUMANAS <span>✳</span> APLICAÇÕES WEB <span>✳</span> AUTOMAÇÃO <span>✳</span> INTELIGÊNCIA ARTIFICIAL <span>✳</span> CONEXÕES HUMANAS <span>✳</span> APLICAÇÕES WEB <span>✳</span></div></div>
 <section className="essence section" id="essencia"><div className="section-label"><span>01 / NOSSA ESSÊNCIA</span><span>SAFE TECHNOLOGY</span></div><div className="essence-layout"><span className="asterisk reveal">✳</span><div><h2 className="word-reveal">{'Tecnologia começa com quem vai usá-la.'.split(' ').map((word,i)=><span key={i}>{word} </span>)}</h2><div className="essence-copy reveal"><p>Onde os pedidos se perdem? Que informações sua equipe precisa copiar de um sistema para outro?</p><p>Na Safe Technology, acompanhamos essas tarefas com a equipe. Assim descobrimos quais etapas automatizar e onde a experiência de cada pessoa faz diferença.</p></div></div></div></section>
 <section className="solutions section" id="solucoes"><div className="section-label"><span>02 / O QUE CONSTRUÍMOS</span><span>PRODUTO E SERVIÇOS</span></div><div className="section-heading reveal"><h2>Soluções para<br/><em>sua operação.</em></h2><p>Use o ChatSafe para atender clientes ou desenvolva um sistema sob medida com a nossa equipe.</p></div><div className="bento">
 <Spotlight className="bento-chat"><div className="card-top"><span className="pill"><span className="status-dot"/> NOSSO PRODUTO</span><MessageCircle size={22}/></div><div className="chat-card-copy"><h3>ChatSafe<span>®</span></h3><p>Responda às dúvidas frequentes dos clientes com IA.</p></div><div className="chat-emblem" aria-hidden="true"><MessageCircle strokeWidth={1}/></div><a className="card-bottom" href="https://chatsafe.chat" target="_blank" rel="noreferrer"><span>Conheça o ChatSafe</span><span className="circle-arrow"><ArrowUpRight size={19}/></span></a></Spotlight>
 <Spotlight className="bento-app"><div className="card-top"><span className="eyebrow">01 / APLICAÇÕES WEB</span><Globe2 size={22}/></div><div className="app-visual" aria-hidden="true"><div className="mini-window"><div className="window-dots">● ● ●</div><div className="mini-sidebar"/><div className="mini-content"><div/><div/><div className="mini-chart">▂ ▄ ▃ ▆ ▅ █</div></div><span className="code-badge">&lt;/&gt;</span></div></div><h3>Sistemas sob medida</h3><p>Reúna pedidos, prazos e responsáveis em um painel.</p><button aria-label="Preparar briefing de webapp" className="corner-link" onClick={()=>setBrief(true)}><ArrowUpRight/></button></Spotlight>
 <Spotlight className="bento-ai"><div className="card-top"><span className="eyebrow">02 / INTELIGÊNCIA ARTIFICIAL</span><Sparkles size={22}/></div><div className="ai-orbit" aria-hidden="true"><i/><i/><i/><span>✳</span></div><h3>Análise de mensagens</h3><p>Classifique solicitações por assunto e identifique prioridades.</p></Spotlight>
 <Spotlight className="bento-flow"><div className="flow-icon"><Workflow size={32}/></div><div><span className="eyebrow">03 / AUTOMAÇÃO</span><h3>Integração de sistemas</h3><p>Atualize cadastros e encaminhe pedidos sem digitar os mesmos dados duas vezes.</p></div><div className="flow-nodes" aria-hidden="true"><span>DADOS</span><i/><Cpu/><i/><span>AÇÃO ↗</span></div></Spotlight>
 </div></section>
 {reduced ? <section className="section journey-static">
 <div className="section-label"><span>03 / UM PEDIDO DO INÍCIO AO FIM</span></div>
 <div className="process-grid">{stages.map(item=><article className="process-step" key={item.n}><span>{item.n}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
 </section> : <div className="journey-scroll" ref={journeyScroll}><section className="journey" data-stage={stage} ref={journey} aria-label="Uma jornada pela inteligência"><div className="journey-top section-label"><span>03 / UM PEDIDO DO INÍCIO AO FIM</span><span>CONTINUE EXPLORANDO ↓</span></div><div className="journey-scene"><Suspense fallback={<NeuralFallback/>}><Scene journey progress={progress} reduced={reduced}/></Suspense></div><div className="human-connection" aria-hidden={stage!==2}><div className="hands-camera"><img src="/images/human-ai-connection.webp" alt="Mão humana e mão robótica se encontram diante de um globo digital luminoso." width="1672" height="941" loading="lazy" decoding="async"/></div></div><div className="journey-vignette"/><div className="journey-copy" aria-live="off"><span className="eyebrow">{stages[stage].tag}</span><motion.h2 key={stage} initial={{y:10}} animate={{y:0}}>{stages[stage].title}</motion.h2><p>{stages[stage].text}</p></div><div className="journey-bottom"><span>ROLE PARA AVANÇAR</span><div className="stage-dots">{stages.map((s,i)=><span className={stage===i?'selected':''} key={s.n}>{s.n}<i/></span>)}</div><span>EXEMPLO DE ATENDIMENTO</span></div></section></div>}
 <section className="showcase" ref={showcase} id="chatsafe"><div className="section-label"><span>04 / TECNOLOGIA EM AÇÃO</span><span>PROJETOS ↗</span></div><div className="showcase-track" ref={track}><article className="showcase-intro"><span className="pill">NA PRÁTICA</span><h2>Do contato<br/>à <em>solução.</em></h2><p>Veja um exemplo de conversa ou prepare o briefing do seu projeto.</p><div className="large-arrow">↗</div></article><article className="project project-chat"><div className="project-top"><span>01 / PRODUTO</span><span>ATENDIMENTO + IA</span></div><div className="project-preview"><div><span className="product-mark"><MessageCircle/> chatsafe</span><h3>Primeiro contato</h3><p>Uma pergunta de cada vez para entender o que o cliente precisa.</p></div><ChatMock/></div><a className="project-bottom" href="https://chatsafe.chat" target="_blank" rel="noreferrer"><span>ChatSafe <small>Visitar chatsafe.chat</small></span><span className="circle-arrow"><ArrowUpRight/></span></a></article><article className="project project-custom"><div className="project-top"><span>02 / SOB MEDIDA</span><span>SEU PRÓXIMO PROJETO</span></div><div className="custom-visual"><span>SEU<br/>NOVO<br/><em>PROJETO.</em></span><div className="wire-orb"/></div><button className="project-bottom" onClick={()=>setBrief(true)}><span>Criar briefing <small>Descreva sua ideia e baixe o arquivo.</small></span><span className="circle-arrow"><ArrowUpRight/></span></button></article></div></section>
 <section className="process section"><div className="section-label"><span>05 / NOSSO JEITO DE FAZER</span><span>ETAPAS DO PROJETO</span></div><h2 className="reveal">Antes do código,<br/><em>uma boa conversa.</em></h2><div className="process-grid">{[['01','Entender','Mapeamos as tarefas com a equipe e definimos o que precisa melhorar.'],['02','Construir','Criamos um protótipo, testamos o fluxo com os usuários e desenvolvemos as integrações.'],['03','Evoluir','Depois do lançamento, avaliamos o uso e priorizamos melhorias com você.']].map(([n,t,d])=><div className="process-step reveal" key={n}><span>{n} <ArrowUpRight size={18}/></span><h3>{t}</h3><p>{d}</p></div>)}</div></section>
 <section className="faq section"><div><span className="eyebrow">FAQ</span><h2>Perguntas<br/><em>frequentes.</em></h2></div><div className="faq-list">{questions.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?null:i)} aria-expanded={faq===i} aria-controls={`answer-${i}`}><span>{q}</span>{faq===i?<Minus size={18}/>:<Plus size={18}/>}</button><div id={`answer-${i}`} hidden={faq!==i}><p>{a}</p></div></div>)}</div></section>
 <footer className="footer"><div className="footer-top"><span className="eyebrow"><span className="status-dot"/> FALE CONOSCO PELO WHATSAPP</span></div><a className="footer-call" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Vamos criar o próximo? Fale conosco pelo WhatsApp"><span>Vamos criar<br/><em>o próximo?</em></span><Magnetic><span className="footer-arrow"><ArrowUpRight strokeWidth={1}/></span></Magnetic></a><div className="footer-bottom"><Brand/><span>© {new Date().getFullYear()} Safe Technology</span><a href="https://chatsafe.chat" target="_blank" rel="noreferrer">ChatSafe <ArrowUpRight size={14}/></a><a href="#inicio">Voltar ao topo ↑</a></div></footer>
 </main>{brief&&<Briefing close={()=>setBrief(false)}/>}</div>
}
